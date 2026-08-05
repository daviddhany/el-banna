/* ============================================================
   EL BANNA — Editable home-page texts (single source of truth)
   Used by:
     - routes/admin.js   → renders the settings form
     - routes/store.js   → passes defaults to the home page
     - views/home.ejs    → falls back to these when a field is empty
   Each item: { key, ar, en?, long?, single? }
     - bilingual field  → saved as home_<key> (Arabic) + home_<key>En
     - single field     → saved as home_<key> only (links / phone)
   ============================================================ */

const sections = [
  {
    label: '⭐ شريط المميزات أعلى الصفحة',
    items: [
      { key: 'trust1', ar: 'قطن الجيزة الأصيل', en: 'Authentic Giza Cotton' },
      { key: 'trust2', ar: 'توصيل خلال 2 – 4 أيام', en: 'Delivery within 2 – 4 days' },
      { key: 'trust3', ar: 'مول الصفوة، الإسكندرية', en: 'Safwa Mall, Alexandria' },
      { key: 'trust4', ar: 'جودة مضمونة 100%', en: '100% Guaranteed Quality' }
    ]
  },
  {
    label: '🧵 قسم "تشكيلتنا المميزة"',
    items: [
      { key: 'featuredEyebrow', ar: 'تشكيلتنا المميزة', en: 'Featured Collection' },
      { key: 'featuredTitle', ar: 'أجدد وأرقى تشكيلة ملابس من EL BANNA', en: 'The finest EL BANNA collection' },
      { key: 'featuredText', ar: 'قطن الجيزة والكتان النيلي في تصاميم عصرية تجمع الأصالة والأناقة.', en: 'Giza cotton and Nilotic linen in modern designs blending heritage and elegance.', long: true },
      { key: 'featuredBtn', ar: 'عرض كل المنتجات', en: 'View All Products' }
    ]
  },
  {
    label: '📂 قسم الفئات',
    items: [
      { key: 'categoriesEyebrow', ar: 'الفئات', en: 'Categories' },
      { key: 'categoriesTitle', ar: 'اختار تشكيلتك المفضلة', en: 'Choose your favourite collection' }
    ]
  },
  {
    label: '🆕 قسم "وصل حديثًا"',
    items: [
      { key: 'newEyebrow', ar: 'وصل حديثًا', en: 'New Arrivals' },
      { key: 'newText', ar: 'أحدث التشكيلات وصلت دلوقتي، موديلات عصرية وخامات مريحة.', en: 'The latest arrivals are here — modern cuts, comfortable fabrics.', long: true }
    ]
  },
  {
    label: '🏬 قسم المعرض والتواصل',
    items: [
      { key: 'showroomEyebrow', ar: 'معرضنا', en: 'Our Showroom' },
      { key: 'showroomTitle', ar: 'زوروا معرض EL BANNA', en: 'Visit the EL BANNA Showroom' },
      { key: 'showroomText', ar: 'تشكيلتنا الكاملة في انتظارك — تعالَ تجرّب الخامات على الطبيعة.', en: 'Our full collection is waiting — come feel the fabrics in person.', long: true },
      { key: 'showroomHours', ar: 'يومياً من 10:00 ص إلى 11:00 م', en: 'Daily 10:00 AM – 11:00 PM' },
      { key: 'showroomAddress', ar: 'مول الصفوة، شارع سعد زغلول، محطة الرمل، الإسكندرية', en: 'Safwa Mall, Saad Zaghloul St., El Raml Station, Alexandria', long: true },
      { key: 'showroomPhone', ar: '01203530006', single: true },
      { key: 'showroomFacebook', ar: 'https://www.facebook.com/elbannawear/', single: true },
      { key: 'showroomMaps', ar: 'https://goo.gl/maps/7JmcnosW3Py', single: true }
    ]
  },
  {
    label: '⭐ قسم آراء العملاء',
    items: [
      { key: 'reviewsEyebrow', ar: 'آراء العملاء', en: 'Customer Reviews' },
      { key: 'reviewsTitle', ar: 'ماذا يقول عملاؤنا', en: 'What our customers say' },
      { key: 'review1', ar: '"الخامة ناعمة والمقاس مضبوط — أحسن من اللي توقعته."', en: '"Soft fabric and a perfect fit — better than I expected."', long: true },
      { key: 'reviewName1', ar: 'أحمد م. — قميص كتان', en: 'Ahmed M. — Linen Shirt' },
      { key: 'review2', ar: '"الطلب وصل سريع والتغليف محترم. هطلب تاني."', en: '"Fast delivery and neat packaging. I will order again."', long: true },
      { key: 'reviewName2', ar: 'شريف ك. — بنطلون', en: 'Sherif K. — Trousers' },
      { key: 'review3', ar: '"الشكل أحسن من الصور والخامة ممتازة."', en: '"Looks better than the photos, and excellent quality."', long: true },
      { key: 'reviewName3', ar: 'كريم س. — كنزة', en: 'Karim S. — Knitwear' }
    ]
  },
  {
    label: '📣 الشريط السفلي (Call to action)',
    items: [
      { key: 'ctaTitle', ar: 'ارتقِ بأسلوبك', en: 'Elevate Your Style' },
      { key: 'ctaText', ar: 'تشكيلات خالدة من أجود الخامات المصرية. اكتشف Nilotic Modernism اليوم.', en: 'Timeless pieces from the finest Egyptian fabrics. Discover Nilotic Modernism today.', long: true },
      { key: 'ctaPrimary', ar: 'زيارة المعرض', en: 'Visit the Showroom' },
      { key: 'ctaSecondary', ar: 'تصفح المنتجات', en: 'Browse Products' }
    ]
  },
  {
    label: '🔻 الفوتر (أسفل كل الصفحات)',
    items: [
      { key: 'footerAbout', ar: 'ملابس رجالي بأرقى الخامات المصرية — قطن الجيزة والكتان النيلي.', en: 'Men\'s clothing in the finest Egyptian fabrics — Giza cotton and Nilotic linen.', long: true },
      { key: 'footerRights', ar: '© 2025 EL BANNA Casual Wear — صُنع في مصر', en: '© 2025 EL BANNA Casual Wear — Crafted in Egypt' }
    ]
  }
];

// Flattened { key: {ar, en, single} } for quick fallback lookups in views
const defaults = {};
sections.forEach(sec => sec.items.forEach(it => {
  defaults[it.key] = { ar: it.ar, en: it.en, single: !!it.single };
}));

module.exports = { sections, defaults };
