require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const Setting = require('../models/Setting');
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/el_banna_shop';
async function seed(){
  await mongoose.connect(uri);
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD || '12345';
  await Admin.findOneAndUpdate({ username }, { username, password: await bcrypt.hash(password, 10), role: 'super_admin', active: true }, { upsert: true });
  await Setting.findOneAndUpdate({ key: 'site' }, { key: 'site', heroEyebrow: 'EL BANNA CASUAL WEAR', heroTitle: 'Nilotic Modernism', heroSubtitle: 'نص تجريبي يوضح وصف البراند هنا — استبدله بالنص النهائي لاحقًا.', heroPrimaryText: 'تسوق الآن', deliveryPrice: 50, defaultSizes: ['S','M','L','XL','XXL','3XL'], heroImages: [] }, { upsert: true, setDefaultsOnInsert: true });
  console.log('✅ Seed done! Login: admin / 12345');
  console.log('   Admin URL: http://localhost:3000/el-banna-dashboard/login');
  await mongoose.disconnect();
}
seed().catch(e => { console.error(e); process.exit(1); });
