// scripts.js

// ترجمة كل النصوص
const translations = {
  ar: {
    'translator-name': 'wardah_shiraz',
    'translator-role': 'مرشدة سياحية ومترجمة — شيراز',
    'insta-link': '@wardah_shiraz',
    'wa-link': 'واتساب',
    'email-link': 'hoseini.sh.2929@gmail.com',
    'hero-text': 'شيراز — مدينة الحب والتاريخ',
    'hero-sub': 'دليل سياحي شامل للمعالم، الجولات، والصور',
    'places-title': 'أهم معالم شيراز',
    'hafez': 'قبر حافظ',
    'saadi': 'سعدیه',
    'persepolis': 'تخت جمشید (برسبوليس)',
    'nasir': 'مسجد نصیرالملک',
    'eram': 'حديقة إرم',
    'karim': 'قلعة كريم خان',
    'quran': 'دروازه القرآن',
    'vakil-bazaar': 'بازار وكيل',
    'vakil-bath': 'حمّام وكيل',
    'n-rustam': 'نقش رستم',
    'about-title': 'عن الراهـنة',
    'about-desc': 'ورداه (wardah_shiraz) مرشدة سياحية ومترجمة متخصصة في جولات شيراز — حجز جولات خاصة، صور، وخدمات ترجمة للسياح.',
    'haitham-logo': 'تصميم هيثم النعيمي<br>Design by Haitham Al-Nuaimi<br>طراحی هیثم نعیمی'
  },
  fa: {
    'translator-name': 'ورداه_شیراز',
    'translator-role': 'راهنمای گردشگری و مترجم — شیراز',
    'insta-link': '@wardah_shiraz',
    'wa-link': 'واتساپ',
    'email-link': 'hoseini.sh.2929@gmail.com',
    'hero-text': 'شیراز — شهر عشق و تاریخ',
    'hero-sub': 'راهنمای جامع جاذبه‌ها، تورها و تصاویر',
    'places-title': 'مهم‌ترین جاذبه‌های شیراز',
    'hafez': 'آرامگاه حافظ',
    'saadi': 'سعدی',
    'persepolis': 'تخت جمشید (پرسپولیس)',
    'nasir': 'مسجد نصیرالملک',
    'eram': 'باغ ارم',
    'karim': 'قلعه کریم خان',
    'quran': 'دروازه قرآن',
    'vakil-bazaar': 'بازار وکیل',
    'vakil-bath': 'حمام وکیل',
    'n-rustam': 'نقش رستم',
    'about-title': 'درباره راهـنه',
    'about-desc': 'ورداه (wardah_shiraz) راهنمای گردشگری و مترجم متخصص در تورهای شیراز — رزرو تور خصوصی، عکس‌ها وخدمات ترجمه برای گردشگران.',
    'haitham-logo': 'طراحی هیثم نعیمی<br>Design by Haitham Al-Nuaimi<br>تصميم هيثم النعيمي'
  },
  en: {
    'translator-name': 'wardah_shiraz',
    'translator-role': 'Tour Guide & Translator — Shiraz',
    'insta-link': '@wardah_shiraz',
    'wa-link': 'WhatsApp',
    'email-link': 'hoseini.sh.2929@gmail.com',
    'hero-text': 'Shiraz — City of Love & History',
    'hero-sub': 'Complete guide to landmarks, tours, and photos',
    'places-title': 'Top Shiraz Attractions',
    'hafez': 'Hafez Tomb',
    'saadi': 'Saadi',
    'persepolis': 'Persepolis',
    'nasir': 'Nasir al-Mulk Mosque',
    'eram': 'Eram Garden',
    'karim': 'Karim Khan Citadel',
    'quran': 'Quran Gate',
    'vakil-bazaar': 'Vakil Bazaar',
    'vakil-bath': 'Vakil Bath',
    'n-rustam': 'Naqsh-e Rustam',
    'about-title': 'About Wardah',
    'about-desc': 'Wardah (wardah_shiraz) is a tour guide & translator specialized in Shiraz tours — private tour booking, photos, and translation services for tourists.',
    'haitham-logo': 'Design by Haitham Al-Nuaimi<br>Design by Haitham Al-Nuaimi<br>طراحی هیثم نعیمی'
  }
};

// دالة تغيير اللغة
function changeLang(lang) {
  Object.keys(translations[lang]).forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = translations[lang][id];
    }
  });

  // تحديث الأزرار لتوضيح اللغة الحالية
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

// تفعيل اللغة العربية افتراضياً عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
  changeLang('ar');

  // إضافة الاستماع للأزرار
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      changeLang(btn.dataset.lang);
    });
  });
});