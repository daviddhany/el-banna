const mongoose = require('mongoose');
const SettingSchema = new mongoose.Schema({
  key: { type: String, unique: true, default: 'site' },
  heroEyebrow: { type: String, default: 'EL BANNA CASUAL WEAR' },
  heroEyebrowEn: { type: String, default: 'EL BANNA CASUAL WEAR' },
  heroTitle: { type: String, default: 'Nilotic Modernism' },
  heroTitleEn: { type: String, default: 'Nilotic Modernism' },
  heroSubtitle: { type: String, default: 'ملابس رجالي بتجمع الأصالة المصرية مع التصميم العصري. زوروا معرضنا في مول الصفوة، الإسكندرية.' },
  heroSubtitleEn: { type: String, default: 'Egyptian heritage meets modern tailoring. Visit us at Safwa Mall, Alexandria.' },
  heroPrimaryText: { type: String, default: 'تسوق الآن' },
  heroPrimaryTextEn: { type: String, default: 'Shop Now' },
  heroImage: { type: String, default: '' },
  heroImages: { type: [String], default: [] },
  homeNoteTitle: { type: String, default: 'قطن الجيزة والكتان النيلي في مكان واحد' },
  homeNoteTitleEn: { type: String, default: 'Giza Cotton & Nilotic Linen in one place' },
  homeNoteText: { type: String, default: 'تشكيلة من أجود أنواع الأقمشة المصرية. بيع جملة وقطاعي.' },
  homeNoteTextEn: { type: String, default: 'A curated collection of Egypt\'s finest fabrics. Retail and wholesale.' },
  deliveryPrice: { type: Number, default: 50 },
  defaultSizes: { type: [String], default: ['S','M','L','XL','XXL','3XL'] },
  categoryOptions: { type: [String], default: ['قمصان','كنزات','بناطيل','أساسيات','جاكيتات','إكسسوارات'] },
  categoryOptionsEn: { type: [String], default: ['Shirts','Knitwear','Trousers','Basics','Outerwear','Accessories'] },
  home: { type: mongoose.Schema.Types.Mixed, default: {} }
}, { timestamps: true });
module.exports = mongoose.model('Setting', SettingSchema);
