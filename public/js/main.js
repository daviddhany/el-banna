/* ============================================================
   EL BANNA — main.js  (brand-new, not Jorero)
   ============================================================ */

/* ── i18n ── */
const EL BANNA_I18N = {
  ar: {
    home:'الرئيسية', products:'المنتجات', newArrivals:'وصل حديثًا', contact:'تواصل معنا', cart:'السلة', search:'بحث', shopNow:'تسوق الآن',
    homeTitle:'أجدد وأرقى تشكيلة ملابس<br>من EL BANNA', homeText:'قطن الجيزة والكتان النيلي في تصاميم عصرية تجمع الأصالة والأناقة.',
    categoriesTitle:'اختار تشكيلتك المفضلة', shopMore:'تسوق المزيد ←',
    newText:'أحدث التشكيلات وصلت دلوقتي، موديلات عصرية وخامات مريحة.',
    reviewsTitle:'ماذا يقول عملاؤنا',
    review1:'"الخامة ناعمة والمقاس مضبوط — أحسن من اللي توقعته."', reviewName1:'أحمد م. — قميص كتان',
    review2:'"الطلب وصل سريع والتغليف محترم. هطلب تاني."', reviewName2:'شريف ك. — بنطلون',
    review3:'"الشكل أحسن من الصور والخامة ممتازة."', reviewName3:'كريم س. — كنزة',
    allProductsTitle:'كل تشكيلة EL BANNA', allProductsText:'اختار منتجك واطلب بسهولة',
    filtersBtn:'☰ الفلاتر', allCategories:'كل الفئات', applyFilter:'تطبيق', clearFilter:'✕ مسح', results:'منتج',
    deliveryLine:'🚚 التوصيل خلال 2 – 4 أيام',
    new:'جديد', size:'المقاس', color:'اللون', quantity:'الكمية',
    addToCart:'🛒 أضف للسلة', continueShopping:'← كمّل التسوق', openCart:'🛒 السلة', viewProduct:'عرض المنتج ←',
    cart:'السلة', yourOrders:'طلباتك', reviewBeforeCheckout:'راجع المنتجات قبل إتمام الطلب',
    emptyCart:'السلة فاضية', total:'الإجمالي', productsTotal:'المنتجات', delivery:'التوصيل',
    finalTotal:'الإجمالي النهائي', checkout:'إتمام الطلب ←', delete:'حذف',
    checkoutText:'اكتب بياناتك وسيظهر الطلب للأدمن', fullName:'الاسم بالكامل',
    phoneNumber:'رقم التليفون', fullAddress:'العنوان بالتفصيل', extraNotes:'ملاحظات', confirmOrder:'تأكيد الطلب ✓',
    orderSummary:'ملخص الطلب', orderSent:'تم إرسال طلبك بنجاح! ✅', orderNumber:'رقم الطلب',
    willContact:'هنراجع الطلب ونتواصل معاك.', shopOther:'تسوق منتجات أخرى',
    footerText:'Nilotic Modernism — ملابس رجالي بأرقى الخامات المصرية',
    adding:'جاري الإضافة...', added:'تمت إضافة المنتج للسلة ✓',
    chooseOptions:'اختار اللون والمقاس الأول', errorTry:'حصلت مشكلة، جرب تاني'
  },
  en: {
    home:'Home', products:'Products', newArrivals:'New Arrivals', contact:'Contact', cart:'Cart', search:'Search', shopNow:'Shop Now',
    homeTitle:'The finest EL BANNA<br>collection', homeText:'Giza cotton and Nilotic linen in modern cuts that blend heritage and elegance.',
    categoriesTitle:'Shop by Category', shopMore:'Shop More →',
    newText:'Fresh arrivals with modern designs and premium Egyptian fabrics.',
    reviewsTitle:'What Our Customers Say',
    review1:'"Soft fabric and perfect fit — better than I expected."', reviewName1:'Ahmed M. — Linen Shirt',
    review2:'"Fast delivery and great packaging. Will order again."', reviewName2:'Sherif K. — Trousers',
    review3:'"Looks better than the photos, excellent quality."', reviewName3:'Karim S. — Knitwear',
    allProductsTitle:'Full EL BANNA Collection', allProductsText:'Choose your product and order easily',
    filtersBtn:'☰ Filters', allCategories:'All Categories', applyFilter:'Apply', clearFilter:'✕ Clear', results:'items',
    deliveryLine:'🚚 Delivery within 2 – 4 days',
    new:'New', size:'Size', color:'Color', quantity:'Quantity',
    addToCart:'🛒 Add to Cart', continueShopping:'← Continue Shopping', openCart:'🛒 Cart', viewProduct:'View Product →',
    cart:'Cart', yourOrders:'Your Orders', reviewBeforeCheckout:'Review products before checkout',
    emptyCart:'Your cart is empty', total:'Total', productsTotal:'Products', delivery:'Delivery',
    finalTotal:'Final Total', checkout:'Checkout →', delete:'Remove',
    checkoutText:'Enter your details and the order will appear for admin', fullName:'Full Name',
    phoneNumber:'Phone Number', fullAddress:'Full Address', extraNotes:'Notes', confirmOrder:'Confirm Order ✓',
    orderSummary:'Order Summary', orderSent:'Order sent successfully! ✅', orderNumber:'Order Number',
    willContact:'We will review and contact you by phone.', shopOther:'Shop More Products',
    footerText:'Nilotic Modernism — Premium Egyptian menswear',
    adding:'Adding...', added:'Product added to cart ✓',
    chooseOptions:'Please choose color and size first', errorTry:'Something went wrong, try again'
  }
};

const EL BANNA_AUTO_EN = {
  'رجالي':'Men','قمصان':'Shirts','قميص':'Shirt','كنزات':'Knitwear','كنزة':'Knitwear',
  'بناطيل':'Trousers','بنطلون':'Trousers','أساسيات':'Basics','جاكيتات':'Outerwear',
  'إكسسوارات':'Accessories','منتجات أخرى':'Other Products','جينز':'Jeans',
  'أسود':'Black','أبيض':'White','أحمر':'Red','أزرق':'Blue','أخضر':'Green',
  'سماوي':'Sky Blue','كحلي':'Navy','رمادي':'Grey','بيج':'Beige','بني':'Brown',
  'نبيتي':'Burgundy','موف':'Mauve','بنفسجي':'Purple','وردي':'Pink','أصفر':'Yellow',
  'برتقالي':'Orange','جملي':'Camel','أوف وايت':'Off White'
};

function hasAr(v){ return /[\u0600-\u06FF]/.test(String(v||'')); }
function autoEn(v){ const r=String(v||'').trim(); return EL BANNA_AUTO_EN[r]||r; }
function pickVal(ar,en,lang){ if(lang!=='en') return ar||en||''; const c=en||ar||''; return hasAr(c)?autoEn(c):c; }
function fmtMoney(v,lang){ const n=Number(v||0); return lang==='en'?n.toLocaleString('en-US')+' EGP':n.toLocaleString('ar-EG')+' جنيه'; }

function getLang(){ return localStorage.getItem('elBannaLang')||'ar'; }
function setLang(l){ localStorage.setItem('elBannaLang',l==='en'?'en':'ar'); applyLang(); window.dispatchEvent(new Event('el-banna-lang-change')); }

function applyLang(){
  const lang=getLang();
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='en'?'ltr':'rtl';
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const k=el.dataset.i18n; const v=EL BANNA_I18N[lang][k]; if(v!==undefined) el.innerHTML=v; });
  document.querySelectorAll('[data-ar][data-en]').forEach(el=>{ el.innerHTML=pickVal(el.dataset.ar,el.dataset.en,lang); });
  document.querySelectorAll('[data-placeholder-ar][data-placeholder-en]').forEach(el=>{ el.placeholder=lang==='en'?el.dataset.placeholderEn:el.dataset.placeholderAr; });
  document.querySelectorAll('[data-lang-link]').forEach(a=>a.classList.toggle('active',a.dataset.langLink===lang));
  document.querySelectorAll('.money[data-price]').forEach(el=>{ el.textContent=fmtMoney(el.dataset.price,lang); });
}
document.addEventListener('DOMContentLoaded', applyLang);

/* ── HEADER ── */
(function(){
  const btn=document.getElementById('mMenuBtn');
  const hdr=document.getElementById('mHeader');
  if(!btn||!hdr) return;
  btn.addEventListener('click',()=>{
    const open=hdr.classList.toggle('open');
    btn.textContent=open?'×':'☰';
  });
  hdr.querySelectorAll('.m-nav a').forEach(a=>a.addEventListener('click',()=>{ hdr.classList.remove('open'); btn.textContent='☰'; }));
})();

/* ── SEARCH ── */
(function(){
  const btn=document.getElementById('mSearchBtn');
  const bar=document.getElementById('mSearchBar');
  if(!btn||!bar) return;
  bar.style.setProperty('display','none','important');
  let open=false;
  btn.addEventListener('click',e=>{ e.stopPropagation(); open=!open; bar.style.setProperty('display',open?'flex':'none','important'); if(open){ bar.querySelector('input')?.focus(); } });
  document.addEventListener('click',e=>{ if(open&&!bar.contains(e.target)&&e.target!==btn){ open=false; bar.style.setProperty('display','none','important'); } });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&open){ open=false; bar.style.setProperty('display','none','important'); } });
})();

/* ── HERO CAROUSEL ── */
(function(){
  const hero=document.getElementById('mHero'); if(!hero) return;
  const slides=Array.from(hero.querySelectorAll('.m-hero-slide'));
  const dots=Array.from(hero.querySelectorAll('.m-hero-dots span'));
  if(!slides.length) return;
  let cur=0, timer;
  slides.forEach(s=>{ s.style.setProperty('opacity','0','important'); s.style.setProperty('position','absolute','important'); s.style.setProperty('inset','0','important'); s.style.setProperty('width','100%','important'); s.style.setProperty('height','100%','important'); s.style.setProperty('object-fit','cover','important'); s.style.setProperty('transition','opacity .7s ease','important'); });
  function show(i){ slides[cur].style.setProperty('opacity','0','important'); dots[cur]?.classList.remove('active'); cur=((i%slides.length)+slides.length)%slides.length; slides[cur].style.setProperty('opacity','1','important'); slides[cur].style.setProperty('z-index','1','important'); dots[cur]?.classList.add('active'); }
  function restart(){ clearInterval(timer); if(slides.length>1) timer=setInterval(()=>show(cur+1),4800); }
  document.getElementById('heroPrev')?.addEventListener('click',()=>{ show(cur-1); restart(); });
  document.getElementById('heroNext')?.addEventListener('click',()=>{ show(cur+1); restart(); });
  dots.forEach((d,i)=>d.addEventListener('click',()=>{ show(i); restart(); }));
  show(0); restart();
})();

/* ── FAV SYSTEM ── */
function getFavs(){ try{return JSON.parse(localStorage.getItem('el_banna_favs')||'[]')}catch(e){return[]} }
function saveFavs(f){ localStorage.setItem('el_banna_favs',JSON.stringify(f)); }
function isFaved(id){ return getFavs().some(f=>f.id===id); }

function updateFavBadge(){
  const c=getFavs().length;
  const b=document.getElementById('mFavBadge');
  if(b){ b.textContent=c>0?String(c):''; b.classList.toggle('visible',c>0); }
}

function applyFavState(){
  document.querySelectorAll('.fav-btn,.m-card-fav').forEach(btn=>{
    const id=btn.dataset.favId; if(!id) return;
    const f=isFaved(id);
    btn.classList.toggle('saved',f);
    btn.textContent=f?'♥':'♡';
  });
  const db=document.getElementById('mFavDetailBtn');
  if(db){ const f=isFaved(db.dataset.favId); db.classList.toggle('saved',f); const h=document.getElementById('mFavHeart'); const l=document.getElementById('mFavLabel'); if(h) h.textContent=f?'♥':'♡'; if(l) l.textContent=f?'في المفضلة ✓':'أضف للمفضلة'; }
}

function toggleFav(btn){
  const id=btn.dataset.favId; if(!id) return;
  let favs=getFavs(); const idx=favs.findIndex(f=>f.id===id); const adding=idx===-1;
  if(!adding) favs.splice(idx,1);
  else favs.push({ id, name:btn.dataset.favName||'', nameEn:btn.dataset.favNameEn||btn.dataset.favName||'', price:btn.dataset.favPrice||0, oldPrice:btn.dataset.favOldPrice||'', image:btn.dataset.favImage||'/public/images/logo.png', url:btn.dataset.favUrl||'#' });
  saveFavs(favs); applyFavState(); updateFavBadge();
  showToast(adding?(getLang()==='en'?'Saved to favorites ♥':'تم الحفظ في المفضلة ♥'):(getLang()==='en'?'Removed from favorites':'تم الإزالة من المفضلة'));
}

document.addEventListener('DOMContentLoaded',()=>{ applyFavState(); updateFavBadge(); });

/* ── TOAST ── */
function showToast(msg){
  let t=document.getElementById('mToast');
  if(!t){ t=document.createElement('div'); t.className='m-toast'; t.id='mToast'; document.body.appendChild(t); }
  t.textContent=msg; t.classList.add('show');
  clearTimeout(window._mToastTimer);
  window._mToastTimer=setTimeout(()=>t.classList.remove('show'),2600);
}

/* ── ADD TO CART (AJAX) ── */
(function(){
  const form=document.querySelector('.buy-box'); if(!form) return;
  form.addEventListener('submit',async function(e){
    e.preventDefault();
    const btn=form.querySelector('button[type="submit"]'); const oldTxt=btn?.textContent;
    if(btn){ btn.disabled=true; btn.textContent=EL BANNA_I18N[getLang()].adding; }
    try{
      const fd=new FormData(form);
      const cc=form.querySelector('input[name="color"]:checked');
      if(cc&&cc.dataset.colorEn) fd.set('colorEn',cc.dataset.colorEn);
      const res=await fetch(form.action,{ method:'POST', body:new URLSearchParams(fd), headers:{'Accept':'application/json','Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'} });
      const data=await res.json();
      showToast((getLang()==='en'?data.messageEn:data.messageAr)||data.message||(res.ok?EL BANNA_I18N[getLang()].added:EL BANNA_I18N[getLang()].chooseOptions));
      if(data&&typeof data.cartCount!=='undefined'){
        const cb=document.getElementById('mCartBtn');
        if(cb){ const sp=cb.querySelector('[data-count]'); if(sp){ sp.dataset.count=data.cartCount; sp.textContent=data.cartCount>0?data.cartCount:''; } }
      }
    }catch(err){ showToast(EL BANNA_I18N[getLang()].errorTry); }
    finally{ if(btn){ btn.disabled=false; btn.textContent=oldTxt; } }
  });
})();

/* ── SECRET ADMIN LOGO ── */
(function(){
  const logo=document.getElementById('secretAdminLogo'); if(!logo) return;
  let clicks=0,timer;
  logo.addEventListener('click',e=>{ e.preventDefault(); clicks++; clearTimeout(timer); timer=setTimeout(()=>clicks=0,6000); if(clicks>=7){ clicks=0; window.location.href='/el-banna-dashboard/login'; } },true);
})();

/* ── OVERFLOW FIX ── */
(function(){ function fix(){ const vw=document.documentElement.clientWidth; document.querySelectorAll('*').forEach(el=>{ const r=el.getBoundingClientRect(); if(r.right>vw+2||r.left<-2){ el.style.maxWidth='100%'; el.style.overflowX='hidden'; } }); } window.addEventListener('load',fix); setTimeout(fix,600); })();
