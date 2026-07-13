import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "nav_home": "Home",
      "nav_about": "About Us",
      "nav_services": "Services",
      "nav_contact": "Contact Us",
      "welcome_msg": "Welcome to Ehtekam",
      // ضيف هنا أي نصوص تانية محتاجها في الموقع
    }
  },
  ar: {
    translation: {
      "nav_home": "الرئيسية",
      "nav_about": "من نحن",
      "nav_services": "خدماتنا",
      "nav_contact": "اتصل بنا",
      "welcome_msg": "مرحباً بكم في إحتكام",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ar', // اللغة الافتراضية للموقع
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

// تغيير اتجاه الموقع تلقائياً (RTL للعربي و LTR للإنجليزي)
i18n.on('languageChanged', (lng) => {
  document.dir = lng === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lng;
});

export default i18n;