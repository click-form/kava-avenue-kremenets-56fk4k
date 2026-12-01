const I18N = {
  uk: {
    brand_name: "Кава Авеню",
    nav_home: "Головна",
    nav_about: "Про нас",
    nav_services: "Меню",
    nav_gallery: "Галерея",
    nav_contacts: "Контакти",
    hero_eyebrow: "Кав'ярня",
    hero_title: "Кава Авеню",
    hero_desc: "Приготування кавових напоїв, десертів та якісний сервіс для поціновувачів кавової культури.",
    btn_menu: "Переглянути меню",
    btn_contacts: "Контакти",
    sec1_title: "Стандарти приготування",
    sec1_text: "Колектив закладу використовує добірні інгредієнти для щоденного приготування класичних кавових позицій та десертів.",
    about_h1: "Про нас",
    about_p1: "Кав'ярня «Кава Авеню» орієнтована на сучасних поціновувачів кавової культури, пропонуючи лаконічне та якісне обслуговування.",
    about_p2: "Колектив кав'ярні дбає про високий стандарт приготування напоїв, використовуючи добірні інгредієнти.",
    about_p3: "У меню представлені різноманітні кавові позиції, десерти та напої, які створюють комфортні умови як для швидкого замовлення, так і для спокійного проведення часу.",
    services_h1: "Меню",
    menu_item_1: "Кава",
    menu_item_1_desc: "Класичні позиції на основі еспресо",
    menu_item_2: "Кавові напої",
    menu_item_2_desc: "Напої з молоком та авторські варіації",
    menu_item_3: "Десерти",
    menu_item_3_desc: "Свіжі десерти до кави",
    gallery_h1: "Галерея",
    contacts_h1: "Контакти",
    map_link: "Відкрити Google Карти",
    footer_copy: "© Кава Авеню. вулиця Шевченка, 2, Кременець."
  },
  ru: {
    brand_name: "Кава Авеню",
    nav_home: "Главная",
    nav_about: "О нас",
    nav_services: "Меню",
    nav_gallery: "Галерея",
    nav_contacts: "Контакты",
    hero_eyebrow: "Кофейня",
    hero_title: "Кава Авеню",
    hero_desc: "Приготовление кофейных напитков, десертов и качественный сервис для ценителей кофейной культуры.",
    btn_menu: "Посмотреть меню",
    btn_contacts: "Контакты",
    sec1_title: "Стандарты приготовления",
    sec1_text: "Коллектив заведения использует отборные ингредиенты для ежедневного приготовления классических кофейных позиций и десертов.",
    about_h1: "О нас",
    about_p1: "Кофейня «Кава Авеню» ориентирована на современных ценителей кофейной культуры, предлагая лаконичное и качественное обслуживание.",
    about_p2: "Коллектив кофейни заботится о высоком стандарте приготовления напитков, используя отборные ингредиенты.",
    about_p3: "В меню представлены разнообразные кофейные позиции, десерты и напитки, создающие комфортные условия как для быстрого заказа, так и для спокойного проведения времени.",
    services_h1: "Меню",
    menu_item_1: "Кофе",
    menu_item_1_desc: "Классические позиции на основе эспрессо",
    menu_item_2: "Кофейные напитки",
    menu_item_2_desc: "Напитки с молоком и авторские вариации",
    menu_item_3: "Десерты",
    menu_item_3_desc: "Свежие десерты к кофе",
    gallery_h1: "Галерея",
    contacts_h1: "Контакты",
    map_link: "Открыть Google Карты",
    footer_copy: "© Кава Авеню. улица Шевченко, 2, Кменец."
  },
  en: {
    brand_name: "Kava Avenue",
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Menu",
    nav_gallery: "Gallery",
    nav_contacts: "Contacts",
    hero_eyebrow: "Coffee Shop",
    hero_title: "Kava Avenue",
    hero_desc: "Preparation of coffee drinks, desserts, and quality service for coffee culture enthusiasts.",
    btn_menu: "View Menu",
    btn_contacts: "Contacts",
    sec1_title: "Preparation Standards",
    sec1_text: "The team uses selected ingredients for the daily preparation of classic coffee options and desserts.",
    about_h1: "About Us",
    about_p1: "Kava Avenue coffee shop focuses on modern coffee culture enthusiasts, offering concise and quality service.",
    about_p2: "The team cares about high drink preparation standards using selected ingredients.",
    about_p3: "The menu features various coffee items, desserts, and drinks that create comfortable conditions for quick orders or quiet time.",
    services_h1: "Menu",
    menu_item_1: "Coffee",
    menu_item_1_desc: "Classic espresso-based items",
    menu_item_2: "Coffee drinks",
    menu_item_2_desc: "Milk-based drinks and signature variations",
    menu_item_3: "Desserts",
    menu_item_3_desc: "Fresh desserts with coffee",
    gallery_h1: "Gallery",
    contacts_h1: "Contacts",
    map_link: "Open Google Maps",
    footer_copy: "© Kava Avenue. 2 Shevchenka St, Kremenets."
  }
};

function setLang(lang) {
  if (!I18N[lang]) return;
  localStorage.setItem('site_lang', lang);
  document.documentElement.lang = lang;
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('site_lang') || 'uk';
  setLang(savedLang);

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => {
      setLang(btn.getAttribute('data-lang'));
    });
  });

  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }
});