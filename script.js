// تعيين اللغة الافتراضية
let currentLang = 'en';

// الكائنات التي تحتوي على النصوص المراد ترجمتها (البيانات كما هي)
const translations = {
    'en': {
        'home': 'Home',
        'portfolio': 'Portfolio',
        'logos': 'Logos',
        'social-media': 'Social Media',
        'print': 'Printables',
        'about': 'About',
        'contact': 'Contact',
        'lang-btn': 'العربية',
        'logo-text': 'Graphic Designer',
        'show-all': 'Show All',
        // نصوص الصفحة الرئيسية
        'hero-h1': 'Hello, I am Rahma',
        'hero-p': 'A detail-oriented Graphic Designer, committed to delivering creative and timely solutions.',
        'btn-start': 'Start Your Project',
        'featured-logos': 'Featured Logos',
        'featured-social': 'Featured Social Media',
        'featured-print': 'Featured Printables',
        'view-details': 'View Details',
        // نصوص صفحة التواصل
        'contact-h2': 'Get In Touch',
        'contact-phone': 'Phone:',
        'contact-email': 'Email:',
        'contact-form-name': 'Your Name',
        'contact-form-email': 'Your Email',
        'contact-form-message': 'Your Message',
        'contact-form-submit': 'Send Message',
        // نصوص صفحة عني
        'about-h2': 'About Me',
        'about-p1': 'I am Rahma, a passionate graphic designer currently studying at the Faculty of Computers and Information, Minia University. I possess one year of professional experience in graphic design, specializing in transforming complex ideas into simple, beautiful, and functional visual designs.',
        'about-p2': 'My academic pursuit in computer science, coupled with a background in Web Development, equips me with a unique blend of creativity and technical proficiency. This integrated perspective allows me to deliver innovative design solutions that are not only visually compelling but also technically sound and user-centric.',
    },
    'ar': {
        'home': 'الرئيسية',
        'portfolio': 'معرض الأعمال',
        'logos': 'الشعارات',
        'social-media': 'سوشيال ميديا',
        'print': 'مطبوعات',
        'about': 'عني',
        'contact': 'تواصل',
        'lang-btn': 'English',
        'logo-text': 'مصممة جرافيك',
        'show-all': 'عرض الكل',
        // نصوص الصفحة الرئيسية
        'hero-h1': 'مرحباً، أنا رحمة',
        'hero-p': 'مصممة جرافيك مهتمة بالتفاصيل وملتزمة بتقديم حلول إبداعية في المواعيد المحددة.',
        'btn-start': 'لنبدأ مشروعك',
        'featured-logos': 'أبرز الشعارات',
        'featured-social': 'أبرز أعمال السوشيال ميديا',
        'featured-print': 'أبرز المطبوعات',
        'view-details': 'عرض التفاصيل',
        // نصوص صفحة التواصل
        'contact-h2': 'تواصل معي',
        'contact-phone': 'الهاتف:',
        'contact-email': 'البريد الإلكتروني:',
        'contact-form-name': 'اسمك',
        'contact-form-email': 'بريدك الإلكتروني',
        'contact-form-message': 'رسالتك',
        'contact-form-submit': 'إرسال الرسالة',
        // نصوص صفحة عني
        'about-h2': 'عني',
        'about-p1': 'أنا رحمة، مصممة جرافيك شغوفة بخبرة سنتين. أتخصص في تحويل الأفكار المعقدة إلى تصاميم بصرية بسيطة، جميلة، وعملية.',
        'about-p2': 'خلفيتي التعليمية في [مجال دراستك] بالإضافة إلى شهاداتي في [اذكر الشهادات] تزودني بمزيج فريد من الإبداع والكفاءة التقنية.',
    }
};

function updateContent(lang) {
    // 1. ترجمة النصوص
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            // التحقق من أن العنصر ليس input لتجنب المشاكل في الـ placeholder
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.setAttribute('placeholder', translations[lang][key]);
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    // 2. تحديث اتجاه القراءة
    const dir = (lang === 'ar') ? 'rtl' : 'ltr';
    document.body.dir = dir;

    // 3. تحديث زر الترجمة
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.textContent = translations[lang]['lang-btn'];
    }
}

function toggleLanguage() {
    currentLang = (currentLang === 'en') ? 'ar' : 'en';
    localStorage.setItem('lang', currentLang); // حفظ اللغة المفضلة للمستخدم
    updateContent(currentLang);
}

// ===========================================
// إضافة منطق القائمة الجانبية (Sidebar Logic)
// ===========================================

function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    const menuButton = document.getElementById('menu-toggle');
    const body = document.body;

    // تبديل فئة 'open' على القائمة الجانبية لفتحها/إغلاقها
    menu.classList.toggle('open');
    // تبديل فئة 'open' على زر القائمة لتغيير شكله (X)
    menuButton.classList.toggle('open');
    // منع التمرير على الجسم الرئيسي عند فتح القائمة
    body.classList.toggle('no-scroll');
}

// تهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // التحقق من وجود اللغة المفضلة في التخزين المحلي وتطبيقها
    const savedLang = localStorage.getItem('lang');
    if (savedLang) {
        currentLang = savedLang;
    } else {
        currentLang = 'en';
    }

    // تطبيق الترجمة
    updateContent(currentLang);

    // ربط وظيفة تبديل اللغة بالزر
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.addEventListener('click', toggleLanguage);
    }
    
    // ربط وظيفة فتح/إغلاق القائمة الجانبية بالزر
    const menuToggleBtn = document.getElementById('menu-toggle');
    if (menuToggleBtn) {
        menuToggleBtn.addEventListener('click', toggleMenu);
    }
    
    // إغلاق القائمة الجانبية عند النقر على أي رابط بداخلها
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // إضافة تأثير التمرير السلس (Smooth Scrolling)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});