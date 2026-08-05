require('dotenv').config();
process.on('unhandledRejection', (reason) => { console.error('UNHANDLED REJECTION:', reason); });
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const path = require('path');
const helmet = require('helmet');
const methodOverride = require('method-override');
const Product = require('./models/Product');
const Admin = require('./models/Admin');
const bcrypt = require('bcryptjs');

const app = express();
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/el_banna_shop';

async function dropOldSlugIndex() {
  try { await Product.collection.dropIndex('slug_1'); } catch (err) { return; }
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.engine('ejs', require('ejs').renderFile);
app.use((req, res, next) => {
  const origRender = res.render.bind(res);
  res.render = function(view, options, callback) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return origRender(view, options, callback);
  };
  next();
});
app.use(helmet({ contentSecurityPolicy: false, xXssProtection: false, xFrameOptions: false }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use('/public', (req, res, next) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  next();
}, express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'el_banna_dev_secret',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: uri }),
  cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 }
}));
app.use((req, res, next) => { res.setHeader('X-Content-Type-Options', 'nosniff'); next(); });

const Setting = require('./models/Setting');
const HOME_TEXT = require('./config/homeText');

app.locals.formatPrice = n => Number(n || 0).toLocaleString('ar-EG') + ' جنيه';
app.use(async (req, res, next) => {
  res.locals.admin = req.session.admin;
  res.locals.cartCount = Array.isArray(req.session.cart) ? req.session.cart.length : 0;
  res.locals.homeDefaults = HOME_TEXT.defaults;
  var isContentAdmin = !!(req.session.admin && ['manager', 'admin', 'super_admin'].includes(req.session.admin.role));
  res.locals.isContentAdmin = isContentAdmin;
  // Editor lives ONLY on URLs that explicitly carry ?edit=1 (the preview link from the dashboard),
  // for an authorized admin. It is never stored in the session, so normal browsing — even by an
  // admin, even in another tab — always shows the clean public page that visitors see.
  var editMode = isContentAdmin && (req.query.edit === '1' || req.query.edit === 'true');
  res.locals.editMode = editMode;
  res.locals.canEditContent = editMode;
  // Make site settings available to every page (footer reads edited text everywhere)
  if (!req.path.startsWith('/public')) {
    try {
      res.locals.settings = await Setting.findOneAndUpdate(
        { key: 'site' }, { $setOnInsert: { key: 'site' } },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      ).lean();
    } catch (e) { res.locals.settings = res.locals.settings || {}; }
  }
  next();
});
app.use('/', require('./routes/store'));
app.use('/el-banna-dashboard', require('./routes/admin'));
app.use((req, res) => res.status(404).render('404', { title: 'الصفحة غير موجودة' }));

async function start() {
  try {
    await mongoose.connect(uri);
    console.log('✅ MongoDB connected');
    await dropOldSlugIndex();

    // Check Cloudinary config
    const { hasCloudinaryConfig } = require('./services/cloudinary');
    if (hasCloudinaryConfig()) {
      console.log('✅ Cloudinary configured — images will upload to cloud');
    } else {
      console.log('⚠️  Cloudinary NOT configured — images saved locally to /public/uploads/');
    }

    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`\n🚀 EL BANNA running at http://localhost:${port}`);
      console.log(`🔐 Admin panel: http://localhost:${port}/el-banna-dashboard/login\n`);
    });
  } catch (err) {
    console.error('Startup error:', err.message);
    process.exit(1);
  }
}
start();
