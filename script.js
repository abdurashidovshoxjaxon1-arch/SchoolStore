function initPasswordToggles() {
  document.querySelectorAll(".password-wrap").forEach(function (wrap) {
    wrap.classList.add("pwd-ready");
    var btn = wrap.querySelector(".password-toggle");
    var input = wrap.querySelector("input");
    if (!btn || !input) return;
    btn.type = "button";
    btn.onclick = function (e) {
      e.preventDefault();
      e.stopPropagation();
      var show = input.getAttribute("type") === "password";
      input.setAttribute("type", show ? "text" : "password");
      btn.classList.toggle("is-visible", show);
      var eye = btn.querySelector(".eye-open");
      var eyeOff = btn.querySelector(".eye-off");
      if (eye) eye.style.display = show ? "none" : "block";
      if (eyeOff) eyeOff.style.display = show ? "block" : "none";
      return false;
    };
  });
}
// Global fallback for eye
document.addEventListener(
  "click",
  function (e) {
    var btn =
      e.target.closest &&
      e.target.closest(".password-toggle, [data-pwd-toggle]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    var wrap = btn.closest(".password-wrap");
    var input = wrap ? wrap.querySelector("input") : null;
    if (!input) return;
    var show =
      input.type === "password" || input.getAttribute("type") === "password";
    input.type = show ? "text" : "password";
    input.setAttribute("type", show ? "text" : "password");
    btn.classList.toggle("is-visible", show);
    var eye = btn.querySelector(".eye-open");
    var eyeOff = btn.querySelector(".eye-off");
    if (eye) eye.style.display = show ? "none" : "block";
    if (eyeOff) eyeOff.style.display = show ? "block" : "none";
  },
  true,
);

function closeAllModals() {
  document
    .querySelectorAll(
      ".modal, #quickViewModal, #authModal, #settingsModal, #checkoutModal",
    )
    .forEach(function (m) {
      if (m) {
        m.classList.remove("open", "active");
        m.style.display = "";
      }
    });
  var qv = document.getElementById("quickViewModal");
  if (qv) {
    qv.classList.remove("open");
    qv.style.display = "none";
  }
  var ad = document.getElementById("adModal");
  if (ad) ad.classList.remove("active");
  var c = document.getElementById("cartSidebar");
  if (c) {
    c.classList.remove("open");
    c.style.transform = "translateX(100%)";
  }
  var w = document.getElementById("wishlistSidebar");
  if (w) {
    w.classList.remove("open");
    w.style.transform = "translateX(100%)";
  }
  var f = document.getElementById("filtersPanel");
  if (f) f.classList.remove("open");
  var o = document.getElementById("overlay");
  if (o) {
    o.classList.remove("active");
    o.style.display = "";
  }
  document.body.style.overflow = "";
  document.body.classList.remove("modal-open");
}
document.addEventListener(
  "click",
  function (e) {
    var t = e.target;
    // Don't interfere with cart button / add to cart
    if (
      t.closest &&
      (t.closest("#cartBtn") ||
        t.closest("[data-add]") ||
        t.closest("#wishlistBtn") ||
        t.closest(".password-toggle") ||
        t.closest(".password-wrap") ||
        t.closest("#authModal") ||
        t.closest("#loginBtn") ||
        t.closest("#registerBtn"))
    )
      return;
    var closer =
      t.closest &&
      t.closest(
        ".modal-close, .cart-close, #qvClose, #quickViewClose, #authClose, #settingsClose, #coX, #wishlistClose, #cartClose",
      );
    if (closer) {
      e.preventDefault();
      e.stopPropagation();
      closeAllModals();
      return;
    }
    if (
      t.id === "overlay" ||
      (t.classList && t.classList.contains("overlay"))
    ) {
      closeAllModals();
    }
  },
  true,
);
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeAllModals();
});

if (!window._closeSidebarsBound) {
  window._closeSidebarsBound = true;
  document.addEventListener(
    "click",
    function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      // X buttons
      if (
        t.closest("#cartClose, .cart-sidebar .cart-close, #continueShopping")
      ) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof closeCart === "function") closeCart();
        return;
      }
      if (t.closest("#wishlistClose, .wishlist-sidebar .cart-close")) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof closeWishlist === "function") closeWishlist();
        return;
      }
      // Overlay click
      if (
        t.id === "overlay" ||
        (t.classList && t.classList.contains("overlay"))
      ) {
        if (typeof closeCart === "function") closeCart();
        if (typeof closeWishlist === "function") closeWishlist();
        if (typeof closeAuth === "function") closeAuth();
        if (typeof closeFilters === "function") closeFilters();
        if (typeof closeAllModals === "function") closeAllModals();
      }
    },
    true,
  );
}

/* Global: yurakcha + savat + ochish — har doim ishlaydi */
if (!window._productActionsBound) {
  window._productActionsBound = true;
  document.addEventListener(
    "click",
    function (e) {
      var t = e.target;
      if (!t || !t.closest) return;

      // Wishlist heart
      var wishBtn = t.closest("[data-wish]");
      if (wishBtn) {
        e.preventDefault();
        e.stopPropagation();
        var wid = +wishBtn.getAttribute("data-wish");
        if (wid && typeof toggleWishlist === "function") toggleWishlist(wid);
        return;
      }

      // Add to cart (+ button on card)
      var addBtn = t.closest("[data-add]");
      if (addBtn) {
        e.preventDefault();
        e.stopPropagation();
        var aid = +addBtn.getAttribute("data-add");
        if (aid && typeof addToCart === "function") addToCart(aid);
        return;
      }

      // Header cart icon
      if (t.closest("#cartBtn")) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof openCart === "function") openCart();
        return;
      }

      // Header wishlist icon
      if (t.closest("#wishlistBtn")) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof openWishlist === "function") openWishlist();
        return;
      }

      // Remove from wishlist in sidebar
      var wr = t.closest("[data-wish-remove]");
      if (wr) {
        e.preventDefault();
        var rid = +wr.getAttribute("data-wish-remove");
        if (rid && typeof toggleWishlist === "function") toggleWishlist(rid);
        return;
      }
    },
    false,
  );
}

/* SchoolStore - Full Script */
("use strict");

let currentLang = localStorage.getItem("ss_lang") || "uz";

const TRANSLATIONS = {
  uz: {
    login: "Kirish",
    register: "Ro'yxatdan o'tish",
    home: "Bosh sahifa",
    categories: "Kategoriyalar",
    featured: "Tanlangan",
    bestsellers: "Eng ko'p sotilgan",
    newarrivals: "Yangi kelganlar",
    flashsale: "Tezkor chegirma",
    products: "Barcha mahsulotlar",
    blog: "Blog",
    about: "Biz haqimizda",
    faq: "Savollar",
    contact: "Aloqa",
    reviews: "Sharhlar",
    search_placeholder: "Sumka, daftar, ruchka qidirish...",
    ai_title: "SchoolStore AI",
    ai_status: "Onlayn",
    ai_welcome: "Salom! Maktab jihozlari haqida savol bering 😊",
    ai_placeholder: "Savolingizni yozing...",
    cart_empty: "Savat bo'sh",
    wishlist_empty: "Sevimlilar bo'sh",
    add_to_cart: "Savatga",
    shop_now: "Xarid qilish",
    browse_categories: "Kategoriyalar",
    continue_shopping: "Davom etish",
    checkout: "To'lovga o'tish",
    subtotal: "Jami",
    shipping: "Yetkazish",
    total: "Umumiy",
    free: "Bepul",
    filters: "Filtrlar",
    reset: "Tozalash",
    your_cart: "Savat",
    wishlist: "Sevimlilar",
    hero_badge: "Maktabga 2026",
    hero_title: "Maktab muvaffaqiyati uchun hamma narsa",
    hero_desc:
      "Sifatli sumkalar, daftarlar, ruchkalar va boshqa maktab jihozlari.",
    hero_stat1: "Baxtli o'quvchilar",
    hero_stat2: "Mahsulotlar",
    hero_stat3: "% Mamnuniyat",
    section_tag_cat: "Kategoriya",
    section_categories: "Kategoriyalarimiz",
    section_tag_feat: "Tanlangan",
    section_featured: "Tanlangan mahsulotlar",
    section_tag_best: "Mashhur",
    section_bestsellers: "Eng ko'p sotilganlar",
    section_tag_new: "Yangi",
    section_new: "Yangi kelganlar",
    section_tag_flash: "Chegirma",
    section_flash: "Tezkor chegirma",
    section_tag_rev: "Sharhlar",
    section_reviews: "Ota-onalar va o'quvchilar nima deydi",
    section_tag_blog: "Yangiliklar",
    section_blog: "Blog va yangiliklar",
    section_tag_about: "Hikoya",
    section_about: "SchoolStore haqida",
    section_tag_faq: "Yordam",
    section_faq: "Ko'p so'raladigan savollar",
    section_tag_contact: "Aloqa",
    section_contact: "Biz bilan bog'laning",
    section_products: "Katalog",
    section_products_title: "Barcha mahsulotlar",
    newsletter_title: "Obuna bo'ling",
    newsletter_desc: "Yangiliklardan xabardor bo'ling.",
    newsletter_btn: "Obuna",
    footer_rights: "Barcha huquqlar himoyalangan.",
    footer_shop: "Do'kon",
    footer_support: "Yordam",
    footer_company: "Kompaniya",
    days: "Kun",
    hours: "Soat",
    mins: "Daq",
    secs: "Son",
    settings: "Sozlamalar",
    set_lang: "Til",
    set_theme: "Mavzu",
    set_currency: "Valyuta",
    set_anim: "Animatsiyalar",
    set_font: "Shrift o'lchami",
    set_save: "Saqlash",
    set_clear_cart: "Savat va sevimlilarni tozalash",
    set_reset: "Barcha ma'lumotlarni o'chirish",
    promo_title: "🎁 Promo kod",
    promo_desc: "SCHOOL10 / 30 / 50 — kuniga 1 marta",
    promo_copy: "Kodni nusxalash",
    recent_tag: "So'nggi",
    faq_tag: "Yordam markazi",
    faq_desc: "Tez-tez so'raladigan savollarga javoblar",
    contact_tag: "Bog'lanish",
    contact_desc: "Buyurtma, ulgurji narx va maslahat uchun yordam beramiz",
    newsletter_title: "Yangiliklardan xabardor bo'ling",
    newsletter_desc: "Chegirmalar va yangi mahsulotlar haqida bilib turing.",
    cart_title: "Savat",
    cart_empty_text: "Savat bo'sh",
    cart_promo: "Promo kod",
    cart_discount: "Chegirma",
    promo_spin: "Tasodifiy",
    promo_copy: "Nusxa",
    promo_title: "🎁 Promo kodlar",
    promo_desc: "Kuniga faqat 1 marta. SCHOOL10 · 30 · 50",
    recent_title: "Yaqinda ko'rilgan",
    start_shopping: "Xaridni boshlash",
  },
  ru: {
    login: "Войти",
    register: "Регистрация",
    home: "Главная",
    categories: "Категории",
    featured: "Избранное",
    bestsellers: "Хиты",
    newarrivals: "Новинки",
    flashsale: "Распродажа",
    products: "Все товары",
    blog: "Блог",
    about: "О нас",
    faq: "Вопросы",
    contact: "Контакты",
    reviews: "Отзывы",
    search_placeholder: "Искать рюкзаки, тетради...",
    ai_title: "SchoolStore AI",
    ai_status: "Онлайн",
    ai_welcome: "Привет! Спросите о школьных товарах 😊",
    ai_placeholder: "Ваш вопрос...",
    cart_empty: "Корзина пуста",
    wishlist_empty: "Избранное пусто",
    add_to_cart: "В корзину",
    shop_now: "Купить",
    browse_categories: "Категории",
    continue_shopping: "Продолжить",
    checkout: "Оформить",
    subtotal: "Итого",
    shipping: "Доставка",
    total: "Всего",
    free: "Бесплатно",
    filters: "Фильтры",
    reset: "Сбросить",
    your_cart: "Корзина",
    wishlist: "Избранное",
    hero_badge: "В школу 2026",
    hero_title: "Всё для успеха в школе",
    hero_desc: "Качественные рюкзаки, тетради, ручки и другие товары.",
    hero_stat1: "Учеников",
    hero_stat2: "Товаров",
    hero_stat3: "% Довольны",
    section_tag_cat: "Категории",
    section_categories: "Наши категории",
    section_tag_feat: "Избранное",
    section_featured: "Избранные товары",
    section_tag_best: "Хиты",
    section_bestsellers: "Хиты продаж",
    section_tag_new: "Новое",
    section_new: "Новинки",
    section_tag_flash: "Скидки",
    section_flash: "Распродажа",
    section_tag_rev: "Отзывы",
    section_reviews: "Отзывы родителей и учеников",
    section_tag_blog: "Новости",
    section_blog: "Блог и новости",
    section_tag_about: "О нас",
    section_about: "О SchoolStore",
    section_tag_faq: "Помощь",
    section_faq: "Частые вопросы",
    section_tag_contact: "Связь",
    section_contact: "Свяжитесь с нами",
    section_products: "Каталог",
    section_products_title: "Все товары",
    newsletter_title: "Подписка",
    newsletter_desc: "Узнавайте о новинках.",
    newsletter_btn: "Подписаться",
    footer_rights: "Все права защищены.",
    footer_shop: "Магазин",
    footer_support: "Поддержка",
    footer_company: "Компания",
    days: "Дни",
    hours: "Часы",
    mins: "Мин",
    secs: "Сек",
    settings: "Настройки",
    set_lang: "Язык",
    set_theme: "Тема",
    set_currency: "Валюта",
    set_anim: "Анимации",
    set_font: "Размер шрифта",
    set_save: "Сохранить",
    set_clear_cart: "Очистить корзину и избранное",
    set_reset: "Сбросить все данные",
    promo_title: "🎁 Промокод",
    promo_desc: "SCHOOL10 / 30 / 50 — 1 раз в день",
    promo_copy: "Скопировать",
    recent_tag: "Недавние",
    faq_tag: "Центр помощи",
    faq_desc: "Ответы на частые вопросы",
    contact_tag: "Связь",
    contact_desc: "Поможем с заказом, оптовыми ценами и советом",
    newsletter_title: "Будьте в курсе",
    newsletter_desc: "Скидки и новинки.",
    cart_title: "Корзина",
    cart_empty_text: "Корзина пуста",
    cart_promo: "Промокод",
    cart_discount: "Скидка",
    promo_spin: "Случайный",
    promo_copy: "Копировать",
    promo_title: "🎁 Промокоды",
    promo_desc: "Только 1 раз в день. SCHOOL10 · 30 · 50",
    recent_title: "Недавно просмотренные",
    start_shopping: "Начать покупки",
  },
  en: {
    login: "Login",
    register: "Register",
    home: "Home",
    categories: "Categories",
    featured: "Featured",
    bestsellers: "Best Sellers",
    newarrivals: "New Arrivals",
    flashsale: "Flash Sale",
    products: "All Products",
    blog: "Blog",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    reviews: "Reviews",
    search_placeholder: "Search bags, notebooks, pens...",
    ai_title: "SchoolStore AI",
    ai_status: "Online",
    ai_welcome: "Hi! Ask me about school supplies 😊",
    ai_placeholder: "Type your question...",
    cart_empty: "Your cart is empty",
    wishlist_empty: "Wishlist empty",
    add_to_cart: "Add to Cart",
    shop_now: "Shop Now",
    browse_categories: "Categories",
    continue_shopping: "Continue",
    checkout: "Checkout",
    subtotal: "Subtotal",
    shipping: "Shipping",
    total: "Total",
    free: "Free",
    filters: "Filters",
    reset: "Reset",
    your_cart: "Cart",
    wishlist: "Wishlist",
    hero_badge: "Back to School 2026",
    hero_title: "Everything for School Success",
    hero_desc: "Premium bags, notebooks, pens, uniforms and more.",
    hero_stat1: "Happy Students",
    hero_stat2: "Products",
    hero_stat3: "% Satisfaction",
    section_tag_cat: "Shop by Category",
    section_categories: "Browse Our Categories",
    section_tag_feat: "Handpicked",
    section_featured: "Featured Products",
    section_tag_best: "Popular",
    section_bestsellers: "Best Sellers",
    section_tag_new: "Just In",
    section_new: "New Arrivals",
    section_tag_flash: "Limited",
    section_flash: "Flash Sale",
    section_tag_rev: "Reviews",
    section_reviews: "What Parents & Students Say",
    section_tag_blog: "News",
    section_blog: "Blog & News",
    section_tag_about: "Our Story",
    section_about: "About SchoolStore",
    section_tag_faq: "Help",
    section_faq: "Frequently Asked Questions",
    section_tag_contact: "Contact",
    section_contact: "Contact Us",
    section_products: "Catalog",
    section_products_title: "All Products",
    newsletter_title: "Stay Updated",
    newsletter_desc: "Get deals and new arrivals.",
    newsletter_btn: "Subscribe",
    footer_rights: "All rights reserved.",
    footer_shop: "Shop",
    footer_support: "Support",
    footer_company: "Company",
    days: "Days",
    hours: "Hours",
    mins: "Mins",
    secs: "Secs",
    settings: "Settings",
    set_lang: "Language",
    set_theme: "Theme",
    set_currency: "Currency",
    set_anim: "Animations",
    set_font: "Font size",
    set_save: "Save",
    set_clear_cart: "Clear Cart & Wishlist",
    set_reset: "Reset All Local Data",
    promo_title: "🎁 Promo code",
    promo_desc: "SCHOOL10 / 30 / 50 — once per day",
    promo_copy: "Copy code",
    recent_tag: "Recent",
    faq_tag: "Help Center",
    faq_desc: "Quick answers to common questions",
    contact_tag: "Get in Touch",
    contact_desc:
      "We're here to help with orders, bulk quotes and product advice",
    newsletter_title: "Stay Updated",
    newsletter_desc: "Get deals and new arrivals.",
    cart_title: "Your Cart",
    cart_empty_text: "Your cart is empty",
    cart_promo: "Promo code",
    cart_discount: "Discount",
    promo_spin: "Random",
    promo_copy: "Copy",
    promo_title: "🎁 Promo codes",
    promo_desc: "Only once per day. SCHOOL10 · 30 · 50",
    recent_title: "Recently viewed",
    start_shopping: "Start Shopping",
  },
};

const PRODUCTS = [
  {
    id: 1,
    name: "ErgoPro School Backpack",
    category: "bags",
    price: 49.99,
    oldPrice: 69.99,
    rating: 4.8,
    reviews: 342,
    emoji: "🎒",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 45,
    desc: "Waterproof ergonomic backpack with laptop sleeve.",
  },
  {
    id: 2,
    name: "Classic Leather School Bag",
    category: "bags",
    price: 79.99,
    oldPrice: null,
    rating: 4.6,
    reviews: 128,
    emoji: "👜",
    badge: null,
    featured: true,
    bestseller: false,
    newArrival: false,
    flash: false,
    stock: 30,
    desc: "Classic leather school bag.",
  },
  {
    id: 3,
    name: "Kids Fun Backpack - Dinosaur",
    category: "backpacks",
    price: 34.99,
    oldPrice: 44.99,
    rating: 4.9,
    reviews: 510,
    emoji: "🦕",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: true,
    flash: true,
    stock: 60,
    desc: "Fun dinosaur backpack for kids.",
  },
  {
    id: 4,
    name: "Sporty Mesh Backpack",
    category: "backpacks",
    price: 39.99,
    oldPrice: null,
    rating: 4.5,
    reviews: 89,
    emoji: "🎒",
    badge: null,
    featured: false,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 40,
    desc: "Breathable mesh sport backpack.",
  },
  {
    id: 5,
    name: "A4 Spiral Notebook Pack (5)",
    category: "notebooks",
    price: 12.99,
    oldPrice: 16.99,
    rating: 4.7,
    reviews: 220,
    emoji: "📓",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 100,
    desc: "Pack of 5 A4 spiral notebooks.",
  },
  {
    id: 6,
    name: "Hardcover Journal - Floral",
    category: "notebooks",
    price: 18.99,
    oldPrice: null,
    rating: 4.8,
    reviews: 156,
    emoji: "📔",
    badge: "new",
    featured: true,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 55,
    desc: "Beautiful floral hardcover journal.",
  },
  {
    id: 7,
    name: "Graph Paper Notebook",
    category: "notebooks",
    price: 6.99,
    oldPrice: null,
    rating: 4.4,
    reviews: 98,
    emoji: "📗",
    badge: null,
    featured: false,
    bestseller: false,
    newArrival: false,
    flash: false,
    stock: 80,
    desc: "Graph paper for math and science.",
  },
  {
    id: 8,
    name: "Composition Notebook Bundle",
    category: "notebooks",
    price: 14.99,
    oldPrice: 19.99,
    rating: 4.6,
    reviews: 187,
    emoji: "📕",
    badge: "sale",
    featured: false,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 70,
    desc: "Bundle of composition notebooks.",
  },
  {
    id: 9,
    name: "Gel Pen Set - 24 Colors",
    category: "pens",
    price: 15.99,
    oldPrice: 22.99,
    rating: 4.9,
    reviews: 640,
    emoji: "🖊️",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 120,
    desc: "24 colorful gel pens.",
  },
  {
    id: 10,
    name: "Fountain Pen Classic",
    category: "pens",
    price: 29.99,
    oldPrice: null,
    rating: 4.7,
    reviews: 210,
    emoji: "🖋️",
    badge: null,
    featured: true,
    bestseller: false,
    newArrival: false,
    flash: false,
    stock: 35,
    desc: "Elegant classic fountain pen.",
  },
  {
    id: 11,
    name: "Ballpoint Pens - Pack of 12",
    category: "pens",
    price: 8.99,
    oldPrice: 11.99,
    rating: 4.5,
    reviews: 330,
    emoji: "✒️",
    badge: "sale",
    featured: false,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 150,
    desc: "Reliable ballpoint pens pack.",
  },
  {
    id: 12,
    name: "Whiteboard Marker Set",
    category: "pens",
    price: 11.99,
    oldPrice: null,
    rating: 4.6,
    reviews: 145,
    emoji: "🖍️",
    badge: null,
    featured: false,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 90,
    desc: "Whiteboard markers for classroom.",
  },
  {
    id: 13,
    name: "HB Pencil Pack - 24pcs",
    category: "pencils",
    price: 7.99,
    oldPrice: 9.99,
    rating: 4.8,
    reviews: 410,
    emoji: "✏️",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 200,
    desc: "24 HB pencils for everyday writing.",
  },
  {
    id: 14,
    name: "Colored Pencils - 48 Colors",
    category: "pencils",
    price: 19.99,
    oldPrice: 27.99,
    rating: 4.9,
    reviews: 520,
    emoji: "🌈",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 85,
    desc: "48 vibrant colored pencils.",
  },
  {
    id: 15,
    name: "Mechanical Pencil Set",
    category: "pencils",
    price: 13.99,
    oldPrice: null,
    rating: 4.6,
    reviews: 176,
    emoji: "✏️",
    badge: "new",
    featured: false,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 65,
    desc: "Mechanical pencils with refills.",
  },
  {
    id: 16,
    name: "Eraser & Sharpener Kit",
    category: "pencils",
    price: 5.99,
    oldPrice: null,
    rating: 4.4,
    reviews: 92,
    emoji: "🧼",
    badge: null,
    featured: false,
    bestseller: false,
    newArrival: false,
    flash: false,
    stock: 110,
    desc: "Erasers and sharpeners kit.",
  },
  {
    id: 17,
    name: "30cm Transparent Ruler",
    category: "rulers",
    price: 2.99,
    oldPrice: null,
    rating: 4.5,
    reviews: 200,
    emoji: "📏",
    badge: null,
    featured: false,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 180,
    desc: "Clear 30cm ruler.",
  },
  {
    id: 18,
    name: "Geometry Set - 10 Pieces",
    category: "rulers",
    price: 12.99,
    oldPrice: 16.99,
    rating: 4.7,
    reviews: 265,
    emoji: "📐",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 75,
    desc: "Complete geometry set.",
  },
  {
    id: 19,
    name: "Metal Ruler 40cm",
    category: "rulers",
    price: 4.99,
    oldPrice: null,
    rating: 4.3,
    reviews: 88,
    emoji: "📏",
    badge: null,
    featured: false,
    bestseller: false,
    newArrival: false,
    flash: false,
    stock: 95,
    desc: "Durable metal ruler 40cm.",
  },
  {
    id: 20,
    name: "Flexible Curve Ruler",
    category: "rulers",
    price: 6.49,
    oldPrice: null,
    rating: 4.5,
    reviews: 70,
    emoji: "➰",
    badge: "new",
    featured: false,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 50,
    desc: "Flexible curve ruler.",
  },
  {
    id: 21,
    name: "School Uniform Shirt - Blue",
    category: "uniforms",
    price: 24.99,
    oldPrice: 32.99,
    rating: 4.6,
    reviews: 190,
    emoji: "👔",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 60,
    desc: "Blue school uniform shirt.",
  },
  {
    id: 22,
    name: "School Trousers - Grey",
    category: "uniforms",
    price: 29.99,
    oldPrice: null,
    rating: 4.5,
    reviews: 140,
    emoji: "👖",
    badge: null,
    featured: false,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 55,
    desc: "Grey school trousers.",
  },
  {
    id: 23,
    name: "School Skirt - Plaid",
    category: "uniforms",
    price: 27.99,
    oldPrice: 34.99,
    rating: 4.7,
    reviews: 160,
    emoji: "👗",
    badge: "sale",
    featured: true,
    bestseller: false,
    newArrival: false,
    flash: true,
    stock: 48,
    desc: "Plaid school skirt.",
  },
  {
    id: 24,
    name: "School Blazer - Navy",
    category: "uniforms",
    price: 59.99,
    oldPrice: null,
    rating: 4.8,
    reviews: 95,
    emoji: "🧥",
    badge: null,
    featured: true,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 30,
    desc: "Navy school blazer.",
  },
  {
    id: 25,
    name: "School Shoes - Black Leather",
    category: "shoes",
    price: 44.99,
    oldPrice: 54.99,
    rating: 4.6,
    reviews: 210,
    emoji: "👞",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 40,
    desc: "Black leather school shoes.",
  },
  {
    id: 26,
    name: "Sports Trainers - White",
    category: "shoes",
    price: 39.99,
    oldPrice: null,
    rating: 4.7,
    reviews: 180,
    emoji: "👟",
    badge: "new",
    featured: false,
    bestseller: true,
    newArrival: true,
    flash: false,
    stock: 50,
    desc: "White sports trainers.",
  },
  {
    id: 27,
    name: "School Socks Pack - 6 Pairs",
    category: "socks",
    price: 9.99,
    oldPrice: 12.99,
    rating: 4.5,
    reviews: 150,
    emoji: "🧦",
    badge: "sale",
    featured: false,
    bestseller: false,
    newArrival: false,
    flash: false,
    stock: 100,
    desc: "6 pairs school socks.",
  },
  {
    id: 28,
    name: "School Tie - Striped",
    category: "uniforms",
    price: 8.99,
    oldPrice: null,
    rating: 4.4,
    reviews: 75,
    emoji: "🎀",
    badge: null,
    featured: false,
    bestseller: false,
    newArrival: false,
    flash: false,
    stock: 70,
    desc: "Striped school tie.",
  },
  {
    id: 29,
    name: "Math Textbook Grade 8",
    category: "books",
    price: 22.99,
    oldPrice: null,
    rating: 4.6,
    reviews: 130,
    emoji: "📘",
    badge: null,
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 80,
    desc: "Grade 8 mathematics textbook.",
  },
  {
    id: 30,
    name: "Science Workbook Pack",
    category: "books",
    price: 18.99,
    oldPrice: 24.99,
    rating: 4.7,
    reviews: 110,
    emoji: "🧪",
    badge: "sale",
    featured: true,
    bestseller: false,
    newArrival: false,
    flash: true,
    stock: 65,
    desc: "Science workbook pack.",
  },
  {
    id: 31,
    name: "English Literature Anthology",
    category: "books",
    price: 26.99,
    oldPrice: null,
    rating: 4.8,
    reviews: 95,
    emoji: "📖",
    badge: null,
    featured: false,
    bestseller: true,
    newArrival: true,
    flash: false,
    stock: 45,
    desc: "English literature anthology.",
  },
  {
    id: 32,
    name: "History Atlas & Guide",
    category: "books",
    price: 21.99,
    oldPrice: null,
    rating: 4.5,
    reviews: 88,
    emoji: "🗺️",
    badge: "new",
    featured: false,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 55,
    desc: "History atlas and study guide.",
  },
  {
    id: 33,
    name: "Scientific Calculator",
    category: "calculators",
    price: 34.99,
    oldPrice: 44.99,
    rating: 4.9,
    reviews: 380,
    emoji: "🔢",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 70,
    desc: "Scientific calculator for exams.",
  },
  {
    id: 34,
    name: "Basic Calculator",
    category: "calculators",
    price: 9.99,
    oldPrice: null,
    rating: 4.3,
    reviews: 120,
    emoji: "🧮",
    badge: null,
    featured: false,
    bestseller: false,
    newArrival: false,
    flash: false,
    stock: 90,
    desc: "Simple basic calculator.",
  },
  {
    id: 35,
    name: "Graphing Calculator Pro",
    category: "calculators",
    price: 89.99,
    oldPrice: 109.99,
    rating: 4.8,
    reviews: 200,
    emoji: "📱",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 25,
    desc: "Advanced graphing calculator.",
  },
  {
    id: 36,
    name: "Watercolor Paint Set",
    category: "art",
    price: 16.99,
    oldPrice: 22.99,
    rating: 4.7,
    reviews: 240,
    emoji: "🎨",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 60,
    desc: "Watercolor paints set.",
  },
  {
    id: 37,
    name: "Acrylic Paint Starter Kit",
    category: "art",
    price: 19.99,
    oldPrice: null,
    rating: 4.6,
    reviews: 160,
    emoji: "🖌️",
    badge: null,
    featured: false,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 50,
    desc: "Acrylic paint starter kit.",
  },
  {
    id: 38,
    name: "Sketch Pad A3",
    category: "art",
    price: 11.99,
    oldPrice: null,
    rating: 4.5,
    reviews: 100,
    emoji: "🖼️",
    badge: null,
    featured: false,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 70,
    desc: "A3 sketch pad for drawing.",
  },
  {
    id: 39,
    name: "Oil Pastels - 36 Colors",
    category: "art",
    price: 14.99,
    oldPrice: 18.99,
    rating: 4.8,
    reviews: 190,
    emoji: "🖍️",
    badge: "sale",
    featured: true,
    bestseller: false,
    newArrival: false,
    flash: false,
    stock: 55,
    desc: "36 oil pastels.",
  },
  {
    id: 40,
    name: "Junior Science Lab Kit",
    category: "science",
    price: 39.99,
    oldPrice: 49.99,
    rating: 4.7,
    reviews: 150,
    emoji: "🔬",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 35,
    desc: "Junior science experiments kit.",
  },
  {
    id: 41,
    name: "Microscope Starter Set",
    category: "science",
    price: 59.99,
    oldPrice: null,
    rating: 4.8,
    reviews: 120,
    emoji: "🔬",
    badge: "new",
    featured: true,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 20,
    desc: "Starter microscope set.",
  },
  {
    id: 42,
    name: "Chemistry Experiment Box",
    category: "science",
    price: 34.99,
    oldPrice: 42.99,
    rating: 4.6,
    reviews: 95,
    emoji: "⚗️",
    badge: "sale",
    featured: false,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 28,
    desc: "Safe chemistry experiments.",
  },
  {
    id: 43,
    name: "Insulated Lunch Box",
    category: "lunchboxes",
    price: 22.99,
    oldPrice: 28.99,
    rating: 4.7,
    reviews: 210,
    emoji: "🍱",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 60,
    desc: "Insulated lunch box.",
  },
  {
    id: 44,
    name: "Stainless Steel Water Bottle",
    category: "lunchboxes",
    price: 18.99,
    oldPrice: null,
    rating: 4.8,
    reviews: 300,
    emoji: "🧴",
    badge: null,
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 80,
    desc: "Stainless steel water bottle.",
  },
  {
    id: 45,
    name: "Bento Lunch Box Set",
    category: "lunchboxes",
    price: 27.99,
    oldPrice: 34.99,
    rating: 4.9,
    reviews: 180,
    emoji: "🥡",
    badge: "sale",
    featured: false,
    bestseller: false,
    newArrival: true,
    flash: true,
    stock: 40,
    desc: "Bento style lunch set.",
  },
  {
    id: 46,
    name: "Pencil Case - Large Zip",
    category: "cases",
    price: 9.99,
    oldPrice: 12.99,
    rating: 4.6,
    reviews: 250,
    emoji: "🗃️",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 100,
    desc: "Large zip pencil case.",
  },
  {
    id: 47,
    name: "Clear Pencil Pouch",
    category: "cases",
    price: 5.99,
    oldPrice: null,
    rating: 4.4,
    reviews: 140,
    emoji: "📎",
    badge: null,
    featured: false,
    bestseller: false,
    newArrival: false,
    flash: false,
    stock: 120,
    desc: "Clear pencil pouch.",
  },
  {
    id: 48,
    name: "3-Ring Binder - 2 inch",
    category: "cases",
    price: 8.99,
    oldPrice: null,
    rating: 4.5,
    reviews: 110,
    emoji: "📂",
    badge: null,
    featured: false,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 75,
    desc: "2-inch 3-ring binder.",
  },
  {
    id: 49,
    name: "Highlighters Pack - 6 Colors",
    category: "pens",
    price: 7.99,
    oldPrice: 10.99,
    rating: 4.8,
    reviews: 320,
    emoji: "✨",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 130,
    desc: "6 color highlighters.",
  },
  {
    id: 50,
    name: "Sticky Notes Mega Pack",
    category: "cases",
    price: 6.99,
    oldPrice: null,
    rating: 4.6,
    reviews: 200,
    emoji: "📝",
    badge: "new",
    featured: false,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 150,
    desc: "Mega pack of sticky notes.",
  },
  {
    id: 51,
    name: "ErgoPro Pro Max Backpack",
    category: "bags",
    price: 64.99,
    oldPrice: 89.99,
    rating: 4.9,
    reviews: 410,
    emoji: "🎒",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: true,
    flash: true,
    stock: 35,
    desc: "Premium large capacity backpack with USB port.",
  },
  {
    id: 52,
    name: "Rainbow Pencil Case",
    category: "cases",
    price: 11.99,
    oldPrice: 15.99,
    rating: 4.7,
    reviews: 190,
    emoji: "🌈",
    badge: "sale",
    featured: true,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 90,
    desc: "Colorful multi-compartment pencil case.",
  },
  {
    id: 53,
    name: "Math Geometry Set",
    category: "rulers",
    price: 9.99,
    oldPrice: 13.99,
    rating: 4.8,
    reviews: 275,
    emoji: "📐",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 110,
    desc: "Compass, protractor, set squares kit.",
  },
  {
    id: 54,
    name: "Whiteboard Markers 12pcs",
    category: "pens",
    price: 10.99,
    oldPrice: null,
    rating: 4.5,
    reviews: 160,
    emoji: "🖍️",
    badge: null,
    featured: false,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 95,
    desc: "Low-odor whiteboard markers.",
  },
  {
    id: 55,
    name: "Kids School Uniform Set",
    category: "uniforms",
    price: 39.99,
    oldPrice: 49.99,
    rating: 4.6,
    reviews: 88,
    emoji: "👕",
    badge: "sale",
    featured: true,
    bestseller: false,
    newArrival: true,
    flash: true,
    stock: 40,
    desc: "Shirt + trousers uniform set.",
  },
  {
    id: 56,
    name: "LED Desk Lamp for Study",
    category: "cases",
    price: 24.99,
    oldPrice: 32.99,
    rating: 4.8,
    reviews: 340,
    emoji: "💡",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 55,
    desc: "Eye-care LED desk lamp with USB.",
  },
  {
    id: 57,
    name: "English-Uzbek Dictionary",
    category: "books",
    price: 19.99,
    oldPrice: null,
    rating: 4.7,
    reviews: 125,
    emoji: "📗",
    badge: "new",
    featured: true,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 70,
    desc: "School English-Uzbek dictionary.",
  },
  {
    id: 58,
    name: "Scientific Calculator FX",
    category: "calculators",
    price: 28.99,
    oldPrice: 36.99,
    rating: 4.9,
    reviews: 520,
    emoji: "🔢",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 85,
    desc: "Advanced scientific calculator.",
  },
  {
    id: 59,
    name: "Acrylic Paint Set 24",
    category: "art",
    price: 21.99,
    oldPrice: 29.99,
    rating: 4.8,
    reviews: 210,
    emoji: "🎨",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 60,
    desc: "24 color acrylic paint set.",
  },
  {
    id: 60,
    name: "Microscope Starter Kit",
    category: "science",
    price: 59.99,
    oldPrice: 79.99,
    rating: 4.7,
    reviews: 95,
    emoji: "🔬",
    badge: "sale",
    featured: true,
    bestseller: false,
    newArrival: true,
    flash: true,
    stock: 25,
    desc: "Kids microscope with slides.",
  },
  {
    id: 61,
    name: "Insulated Lunch Bag",
    category: "lunchboxes",
    price: 16.99,
    oldPrice: 22.99,
    rating: 4.6,
    reviews: 180,
    emoji: "🛍️",
    badge: "sale",
    featured: false,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 75,
    desc: "Thermal insulated lunch bag.",
  },
  {
    id: 62,
    name: "School Shoes Classic Black",
    category: "shoes",
    price: 42.99,
    oldPrice: 54.99,
    rating: 4.5,
    reviews: 150,
    emoji: "👞",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 50,
    desc: "Durable black school shoes.",
  },
  {
    id: 63,
    name: "Sports Socks Pack 6",
    category: "socks",
    price: 12.99,
    oldPrice: null,
    rating: 4.4,
    reviews: 200,
    emoji: "🧦",
    badge: null,
    featured: false,
    bestseller: true,
    newArrival: false,
    flash: false,
    stock: 120,
    desc: "Pack of 6 school sports socks.",
  },
  {
    id: 64,
    name: "Mechanical Pencil 0.7 Pack",
    category: "pencils",
    price: 8.99,
    oldPrice: 11.99,
    rating: 4.8,
    reviews: 410,
    emoji: "✏️",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 140,
    desc: "0.7mm mechanical pencils pack of 5.",
  },
  {
    id: 65,
    name: "A5 Daily Planner 2026",
    category: "notebooks",
    price: 15.99,
    oldPrice: 19.99,
    rating: 4.9,
    reviews: 280,
    emoji: "📅",
    badge: "new",
    featured: true,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 65,
    desc: "2026 academic year daily planner.",
  },
  {
    id: 66,
    name: "USB Flash Drive 64GB",
    category: "cases",
    price: 11.99,
    oldPrice: 16.99,
    rating: 4.6,
    reviews: 330,
    emoji: "💾",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 100,
    desc: "64GB USB flash drive for school projects.",
  },
  {
    id: 67,
    name: "Globe 30cm Educational",
    category: "science",
    price: 34.99,
    oldPrice: 44.99,
    rating: 4.7,
    reviews: 70,
    emoji: "🌍",
    badge: "sale",
    featured: false,
    bestseller: false,
    newArrival: true,
    flash: false,
    stock: 30,
    desc: "30cm political educational globe.",
  },
  {
    id: 68,
    name: "Oil Pastels 48 Colors",
    category: "art",
    price: 13.99,
    oldPrice: 18.99,
    rating: 4.8,
    reviews: 245,
    emoji: "🖍️",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false,
    flash: true,
    stock: 80,
    desc: "Soft oil pastels 48 colors.",
  },
  {
    id: 69,
    name: "School Tie Classic",
    category: "uniforms",
    price: 7.99,
    oldPrice: null,
    rating: 4.3,
    reviews: 60,
    emoji: "👔",
    badge: null,
    featured: false,
    bestseller: false,
    newArrival: false,
    flash: false,
    stock: 90,
    desc: "Classic school uniform tie.",
  },
  {
    id: 70,
    name: "Mega School Starter Kit",
    category: "bags",
    price: 99.99,
    oldPrice: 129.99,
    rating: 4.9,
    reviews: 520,
    emoji: "🎁",
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: true,
    flash: true,
    stock: 40,
    desc: "Backpack + notebooks + pens + case full kit.",
  },
];

const CATEGORIES = [
  { id: "bags", emoji: "🎒", name: "Bags", count: 0 },
  { id: "backpacks", emoji: "🦕", name: "Backpacks", count: 0 },
  { id: "notebooks", emoji: "📓", name: "Notebooks", count: 0 },
  { id: "pens", emoji: "🖊️", name: "Pens", count: 0 },
  { id: "pencils", emoji: "✏️", name: "Pencils", count: 0 },
  { id: "rulers", emoji: "📏", name: "Rulers", count: 0 },
  { id: "uniforms", emoji: "👔", name: "Uniforms", count: 0 },
  { id: "shoes", emoji: "👞", name: "Shoes", count: 0 },
  { id: "socks", emoji: "🧦", name: "Socks", count: 0 },
  { id: "books", emoji: "📘", name: "Books", count: 0 },
  { id: "calculators", emoji: "🔢", name: "Calculators", count: 0 },
  { id: "art", emoji: "🎨", name: "Art", count: 0 },
  { id: "science", emoji: "🔬", name: "Science", count: 0 },
  { id: "lunchboxes", emoji: "🍱", name: "Lunch", count: 0 },
  { id: "cases", emoji: "🗃️", name: "Cases", count: 0 },
];
function updateCategoryCounts() {
  CATEGORIES.forEach(
    (c) => (c.count = PRODUCTS.filter((p) => p.category === c.id).length),
  );
}
updateCategoryCounts();

const CAT_LABELS = {
  uz: {
    bags: "Sumkalar",
    backpacks: "Ryukzaklar",
    notebooks: "Daftarlar",
    pens: "Ruchkalar",
    pencils: "Qalamlar",
    rulers: "Chizg'ichlar",
    uniforms: "Uniforma",
    shoes: "Oyoq kiyim",
    socks: "Paypoqlar",
    books: "Kitoblar",
    calculators: "Kalkulyatorlar",
    art: "San'at",
    science: "Fan",
    lunchboxes: "Nonushta",
    cases: "Qalamdon",
  },
  ru: {
    bags: "Сумки",
    backpacks: "Рюкзаки",
    notebooks: "Тетради",
    pens: "Ручки",
    pencils: "Карандаши",
    rulers: "Линейки",
    uniforms: "Форма",
    shoes: "Обувь",
    socks: "Носки",
    books: "Книги",
    calculators: "Калькуляторы",
    art: "Творчество",
    science: "Наука",
    lunchboxes: "Ланчбоксы",
    cases: "Пеналы",
  },
  en: {
    bags: "Bags",
    backpacks: "Backpacks",
    notebooks: "Notebooks",
    pens: "Pens",
    pencils: "Pencils",
    rulers: "Rulers",
    uniforms: "Uniforms",
    shoes: "Shoes",
    socks: "Socks",
    books: "Books",
    calculators: "Calculators",
    art: "Art",
    science: "Science",
    lunchboxes: "Lunch Boxes",
    cases: "Cases",
  },
};
function getCatLabel(cat) {
  return (CAT_LABELS[currentLang] || CAT_LABELS.en)[cat] || cat;
}
const NAME_TR = {
  uz: {
    "ErgoPro School Backpack": "ErgoPro Maktab ryukzak",
    "Classic Leather School Bag": "Klassik charm Maktab sumka",
    "Kids Fun Backpack - Dinosaur": "Bolalar Qiziqarli ryukzak- Dinozavr",
    "Sporty Mesh Backpack": "Sport to'rli ryukzak",
    "A4 Spiral Notebook Pack (5)": "A4 Spiral daftar to'plam (5)",
    "Hardcover Journal - Floral": "Qattiq muqovali jurnal- Gulli",
    "Graph Paper Notebook": "Katak qog'oz daftar",
    "Composition Notebook Bundle": "Kompozitsiya daftar to'plam",
    "Gel Pen Set - 24 Colors": "Gel ruchka to'plam- 24 ranglar",
    "Fountain Pen Classic": "Avtoruchka ruchka Klassik",
    "Ballpoint Pens - Pack of 12": "Sharikli ruchkalar- to'plam 12",
    "Whiteboard Marker Set": "Doska marker to'plam",
    "HB Pencil Pack - 24pcs": "HB qalam to'plam- 24pcs",
    "Colored Pencils - 48 Colors": "Rangli qalamlar- 48 ranglar",
    "Mechanical Pencil Set": "Mexanik qalam to'plam",
    "Eraser & Sharpener Kit": "O'chirg'ich & Qalam o'tkizgich to'plam",
    "30cm Transparent Ruler": "30cm Shaffof chizg'ich",
    "Geometry Set - 10 Pieces": "Geometriya to'plam- 10 qism",
    "Metal Ruler 40cm": "Metall chizg'ich 40cm",
    "Flexible Curve Ruler": "Egiluvchan Egri chizg'ich",
    "School Uniform Shirt - Blue": "Maktab Uniforma ko'ylak- Ko'k",
    "School Trousers - Grey": "Maktab Shim- Kulrang",
    "School Skirt - Plaid": "Maktab Yubka- Katkali",
    "School Blazer - Navy": "Maktab Pidjak- To'q ko'k",
    "School Shoes - Black Leather": "Maktab tufli- Qora charm",
    "Sports Trainers - White": "Sport krossovka- Oq",
    "School Socks Pack - 6 Pairs": "Maktab Paypoq to'plam- 6 juft",
    "School Tie - Striped": "Maktab Galstuk- Chiziqli",
    "Math Textbook Grade 8": "Matematika darslik sinf 8",
    "Science Workbook Pack": "Fan ish daftari to'plam",
    "English Literature Anthology": "Ingliz adabiyot to'plam",
    "History Atlas & Guide": "Tarix atlas & qo'llanma",
    "Scientific Calculator": "Ilmiy kalkulyator",
    "Basic Calculator": "Oddiy kalkulyator",
    "Graphing Calculator Pro": "Grafik kalkulyator Pro",
    "Watercolor Paint Set": "Akvarel bo'yoq to'plam",
    "Acrylic Paint Starter Kit": "Akril bo'yoq Boshlang'ich to'plam",
    "Sketch Pad A3": "Chizma bloknot A3",
    "Oil Pastels - 36 Colors": "Yog'li pastel- 36 ranglar",
    "Junior Science Lab Kit": "Bolalar Fan laboratoriya to'plam",
    "Microscope Starter Set": "Mikroskop Boshlang'ich to'plam",
    "Chemistry Experiment Box": "Kimyo tajriba quti",
    "Insulated Lunch Box": "Issiqlik saqlovchi Nonushta quti",
    "Stainless Steel Water Bottle": "Zanglamas po'lat Suv idish",
    "Bento Lunch Box Set": "Bento Nonushta quti to'plam",
    "Pencil Case - Large Zip": "Qalamdon- Katta zamokli",
    "Clear Pencil Pouch": "Shaffof qalam sumkachka",
    "3-Ring Binder - 2 inch": "3-halqali papka- 2 dyuym",
    "Highlighters Pack - 6 Colors": "Markerlar to'plam- 6 ranglar",
    "Sticky Notes Mega Pack": "Yopishqoq yozuvlar Mega to'plam",
    "Rolling School Bag": "G'ildirakli Maktab sumka",
    "Mini Backpack - Pastel": "Mini ryukzak- Pastel",
    "Dotted Bullet Journal": "Nuqtali Bullet jurnal",
    "Recycled Paper Notebooks (3)": "Qayta ishlangan qog'oz Notebooks (3)",
    "Calligraphy Pen Set": "Xattotlik ruchka to'plam",
    "Fineliner Pens - 12 Pack": "Ince ruchkalar- 12 to'plam",
    "Charcoal Pencil Set": "Ko'mir qalam to'plam",
    "Watercolor Pencils - 24": "Akvarel qalamlar- 24",
    "Protractor & Compass Kit": "Transportir & Tsirkul to'plam",
    "Steel Triangle Ruler Set": "po'lat Uchburchak chizg'ich to'plam",
    "School Polo Shirt - White": "Maktab Polo ko'ylak- Oq",
    "School Cardigan - Navy": "Maktab Kardigan- To'q ko'k",
    "Canvas School Shoes": "Kanvas Maktab tufli",
    "Indoor School Slippers": "Ichki Maktab shippak",
    "Ankle Socks Pack - 8": "To'piq Paypoq to'plam- 8",
    "Knee-High School Socks": "Knee-High Maktab Paypoq",
    "Physics Textbook Grade 9": "Fizika darslik sinf 9",
    "Biology Lab Workbook": "Biologiya laboratoriya ish daftari",
    "Dictionary English-Uzbek": "Lug'at Ingliz-Uzbek",
    "World Map Poster Set": "Dunyo xarita plakat to'plam",
    "Solar Calculator": "Quyosh kalkulyator",
    "Exam Calculator Bundle": "Imtihon kalkulyator to'plam",
    "Gouache Paint Set": "Guash bo'yoq to'plam",
    "Brush Set - 12 Pieces": "Cho'tka to'plam- 12 qism",
    "Canvas Boards Pack (5)": "Kanvas taxtalar to'plam (5)",
    "Clay Modeling Kit": "Loy Modellashtirish to'plam",
    "Robotics Starter Kit": "Robototexnika Boshlang'ich to'plam",
    "Magnet Science Set": "Magnit Fan to'plam",
    "Crystal Growing Kit": "Kristall o'stirish to'plam",
    "Space Telescope Junior": "Kosmik teleskop Bolalar",
  },
  ru: {
    "ErgoPro School Backpack": "ErgoPro Школьный рюкзак",
    "Classic Leather School Bag": "Классическая кожаная Школьный сумка",
    "Kids Fun Backpack - Dinosaur": "Детский Весёлый рюкзак- Динозавр",
    "Sporty Mesh Backpack": "Спортивный сетчатый рюкзак",
    "A4 Spiral Notebook Pack (5)": "A4 Спиральная тетрадь набор (5)",
    "Hardcover Journal - Floral": "Твёрдая обложка ежедневник- Цветочный",
    "Graph Paper Notebook": "В клетку бумага тетрадь",
    "Composition Notebook Bundle": "Общая тетрадь набор",
    "Gel Pen Set - 24 Colors": "Гелевая ручка набор- 24 цветов",
    "Fountain Pen Classic": "Перьевая ручка Классическая",
    "Ballpoint Pens - Pack of 12": "Шариковые ручки- набор 12",
    "Whiteboard Marker Set": "Для доски маркер набор",
    "HB Pencil Pack - 24pcs": "HB карандаш набор- 24pcs",
    "Colored Pencils - 48 Colors": "Цветные карандаши- 48 цветов",
    "Mechanical Pencil Set": "Механический карандаш набор",
    "Eraser & Sharpener Kit": "Ластик & точилка набор",
    "30cm Transparent Ruler": "30cm Прозрачная линейка",
    "Geometry Set - 10 Pieces": "Геометрия набор- 10 предметов",
    "Metal Ruler 40cm": "Металлическая линейка 40cm",
    "Flexible Curve Ruler": "Гибкая кривая линейка",
    "School Uniform Shirt - Blue": "Школьный Форма рубашка- Синяя",
    "School Trousers - Grey": "Школьный Брюки- Серые",
    "School Skirt - Plaid": "Школьный Юбка- В клетку",
    "School Blazer - Navy": "Школьный Пиджак- Тёмно-синий",
    "School Shoes - Black Leather": "Школьный туфли- Чёрные кожаная",
    "Sports Trainers - White": "Спортивные кроссовки- Белые",
    "School Socks Pack - 6 Pairs": "Школьный Носки набор- 6 пар",
    "School Tie - Striped": "Школьный Галстук- Полосатый",
    "Math Textbook Grade 8": "Математика учебник класс 8",
    "Science Workbook Pack": "Наука рабочая тетрадь набор",
    "English Literature Anthology": "Английская литература антология",
    "History Atlas & Guide": "История атлас & гид",
    "Scientific Calculator": "Научный калькулятор",
    "Basic Calculator": "Простой калькулятор",
    "Graphing Calculator Pro": "Графический калькулятор Про",
    "Watercolor Paint Set": "Акварель краски набор",
    "Acrylic Paint Starter Kit": "Акрил краски Стартовый набор",
    "Sketch Pad A3": "Скетч блокнот A3",
    "Oil Pastels - 36 Colors": "Масляная пастель- 36 цветов",
    "Junior Science Lab Kit": "Детский Наука лаборатория набор",
    "Microscope Starter Set": "Микроскоп Стартовый набор",
    "Chemistry Experiment Box": "Химия опыт коробка",
    "Insulated Lunch Box": "Термо Ланч коробка",
    "Stainless Steel Water Bottle": "Нержавеющая сталь Вода бутылка",
    "Bento Lunch Box Set": "Бенто Ланч коробка набор",
    "Pencil Case - Large Zip": "Пенал- Большой на молнии",
    "Clear Pencil Pouch": "Прозрачный карандаш чехол",
    "3-Ring Binder - 2 inch": "3-кольцевая папка- 2 дюйм",
    "Highlighters Pack - 6 Colors": "Маркеры набор- 6 цветов",
    "Sticky Notes Mega Pack": "Стикеры заметки Мега набор",
    "Rolling School Bag": "На колёсах Школьный сумка",
    "Mini Backpack - Pastel": "Мини рюкзак- Пастель",
    "Dotted Bullet Journal": "В точку Bullet ежедневник",
    "Recycled Paper Notebooks (3)": "Переработанная бумага Notebooks (3)",
    "Calligraphy Pen Set": "Каллиграфия ручка набор",
    "Fineliner Pens - 12 Pack": "Линер ручки- 12 набор",
    "Charcoal Pencil Set": "Угольный карандаш набор",
    "Watercolor Pencils - 24": "Акварель карандаши- 24",
    "Protractor & Compass Kit": "Транспортир & Циркуль набор",
    "Steel Triangle Ruler Set": "сталь Треугольник линейка набор",
    "School Polo Shirt - White": "Школьный Поло рубашка- Белые",
    "School Cardigan - Navy": "Школьный Кардиган- Тёмно-синий",
    "Canvas School Shoes": "Тканевые Школьный туфли",
    "Indoor School Slippers": "Домашние Школьный тапочки",
    "Ankle Socks Pack - 8": "Короткие Носки набор- 8",
    "Knee-High School Socks": "Knee-High Школьный Носки",
    "Physics Textbook Grade 9": "Физика учебник класс 9",
    "Biology Lab Workbook": "Биология лаборатория рабочая тетрадь",
    "Dictionary English-Uzbek": "Словарь Английская-Uzbek",
    "World Map Poster Set": "Мир карта постер набор",
    "Solar Calculator": "Солнечный калькулятор",
    "Exam Calculator Bundle": "Экзамен калькулятор набор",
    "Gouache Paint Set": "Гуашь краски набор",
    "Brush Set - 12 Pieces": "Кисти набор- 12 предметов",
    "Canvas Boards Pack (5)": "Тканевые холсты набор (5)",
    "Clay Modeling Kit": "Глина лепка набор",
    "Robotics Starter Kit": "Робототехника Стартовый набор",
    "Magnet Science Set": "Магнит Наука набор",
    "Crystal Growing Kit": "Кристалл выращивание набор",
    "Space Telescope Junior": "Космический телескоп Детский",
  },
  en: {},
};

function getProductName(p) {
  if (!p) return "";
  try {
    if (p.names && p.names[currentLang]) return p.names[currentLang];
    const dict = typeof NAME_TR !== "undefined" ? NAME_TR[currentLang] : null;
    if (dict && dict[p.name]) return dict[p.name];
    // fallback: search by id if name key mismatch
    if (dict) {
      for (const k of Object.keys(dict)) {
        if (k.toLowerCase() === String(p.name).toLowerCase()) return dict[k];
      }
    }
  } catch (e) {}
  return p.name;
}

window.TYPE_IMAGES = {
  backpack:
    "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=480&h=360&q=80",
  bag: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=480&h=360&q=80",
  notebook:
    "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=480&h=360&q=80",
  journal:
    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=480&h=360&q=80",
  pen: "https://images.unsplash.com/photo-1583485088034-697b5bc36b55?auto=format&fit=crop&w=480&h=360&q=80",
  marker:
    "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=480&h=360&q=80",
  pencil:
    "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=480&h=360&q=80",
  colored_pencil:
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=480&h=360&q=80",
  eraser:
    "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=480&h=360&q=80",
  ruler:
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=480&h=360&q=80",
  geometry:
    "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=480&h=360&q=80",
  uniform:
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=480&h=360&q=80",
  shirt:
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=480&h=360&q=80",
  shoes:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=480&h=360&q=80",
  socks:
    "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=480&h=360&q=80",
  book: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=480&h=360&q=80",
  textbook:
    "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=480&h=360&q=80",
  calculator:
    "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=480&h=360&q=80",
  paint:
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=480&h=360&q=80",
  science:
    "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=480&h=360&q=80",
  microscope:
    "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=480&h=360&q=80",
  lunchbox:
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=480&h=360&q=80",
  bottle:
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=480&h=360&q=80",
  pencilcase:
    "https://images.unsplash.com/photo-1456735190827-d1262f176900?auto=format&fit=crop&w=480&h=360&q=80",
  default:
    "https://images.unsplash.com/photo-1456513080800-b6f5c0dfc477?auto=format&fit=crop&w=480&h=360&q=80",
};
const CAT_TO_TYPE = {
  bags: "bag",
  backpacks: "backpack",
  notebooks: "notebook",
  pens: "pen",
  pencils: "pencil",
  rulers: "ruler",
  uniforms: "uniform",
  shoes: "shoes",
  socks: "socks",
  books: "book",
  calculators: "calculator",
  art: "paint",
  science: "science",
  lunchboxes: "lunchbox",
  cases: "pencilcase",
};
function detectProductType(p) {
  const n = (p.name || "").toLowerCase();
  if (/backpack/.test(n)) return "backpack";
  if (/bag|rolling|sleeve|laptop/.test(n)) return "bag";
  if (/journal|planner|bullet/.test(n)) return "journal";
  if (
    /notebook|daftar|composition|spiral|dotted|recycled|paper pad|flash card/.test(
      n,
    )
  )
    return "notebook";
  if (/highlighter|correction/.test(n)) return "marker";
  if (/marker|whiteboard|fineliner|calligraphy/.test(n)) return "marker";
  if (/fountain|gel pen|ballpoint|\bpen\b|pens -/.test(n)) return "pen";
  if (/colored pencil|colour|watercolor pencil/.test(n))
    return "colored_pencil";
  if (/charcoal|mechanical|hb pencil|pencil/.test(n)) return "pencil";
  if (/eraser|sharpener|stapler|scissors|glue/.test(n)) return "eraser";
  if (/geometry|protractor|compass|triangle/.test(n)) return "geometry";
  if (/ruler/.test(n)) return "ruler";
  if (/shirt|polo/.test(n)) return "shirt";
  if (/trouser|skirt|blazer|uniform|cardigan|tie/.test(n)) return "uniform";
  if (/shoe|trainer|slipper|canvas/.test(n)) return "shoes";
  if (/sock/.test(n)) return "socks";
  if (
    /textbook|workbook|literature|atlas|dictionary|physics|biology|math|history|english|map|book/.test(
      n,
    )
  )
    return "textbook";
  if (/calculator|solar/.test(n)) return "calculator";
  if (/paint|watercolor|acrylic|pastel|gouache|brush|canvas|clay|craft/.test(n))
    return "paint";
  if (/microscope|telescope/.test(n)) return "microscope";
  if (/science|chemistry|lab|robot|magnet|crystal/.test(n)) return "science";
  if (/bottle|ice pack/.test(n)) return "bottle";
  if (/lunch|bento|snack|thermal/.test(n)) return "lunchbox";
  if (/case|pouch|binder|folder|organizer|lamp|box/.test(n))
    return "pencilcase";
  return CAT_TO_TYPE[p.category] || "default";
}

var PRODUCT_PHOTO = {
  1: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=480&h=360&fit=crop",
  2: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=480&h=360&fit=crop",
  3: "https://images.unsplash.com/photo-1575844264771-bbc2793bc6e9?w=480&h=360&fit=crop",
  4: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=480&h=360&fit=crop",
  5: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=480&h=360&fit=crop",
  6: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=480&h=360&fit=crop",
  7: "https://images.unsplash.com/photo-1516414447565-b14be3842234?w=480&h=360&fit=crop",
  8: "https://images.unsplash.com/photo-1456513080800-b6f5c0dfc477?w=480&h=360&fit=crop",
  9: "https://images.unsplash.com/photo-1583485088034-697b5bc36b55?w=480&h=360&fit=crop",
  10: "https://images.unsplash.com/photo-1563089145-5997820436ba?w=480&h=360&fit=crop",
  11: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5b3?w=480&h=360&fit=crop",
  12: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=480&h=360&fit=crop",
  13: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=480&h=360&fit=crop",
  14: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=480&h=360&fit=crop",
  15: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=480&h=360&fit=crop",
  16: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=480&h=360&fit=crop",
  17: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=480&h=360&fit=crop",
  18: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=480&h=360&fit=crop",
  19: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=480&h=360&fit=crop",
  20: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=480&h=360&fit=crop",
  21: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=480&h=360&fit=crop",
  22: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=480&h=360&fit=crop",
  23: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=480&h=360&fit=crop",
  24: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=480&h=360&fit=crop",
  25: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=480&h=360&fit=crop",
  26: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=480&h=360&fit=crop",
  27: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=480&h=360&fit=crop",
  28: "https://images.unsplash.com/photo-1598875798854-c897c5110bba?w=480&h=360&fit=crop",
  29: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=480&h=360&fit=crop",
  30: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=480&h=360&fit=crop",
  31: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=480&h=360&fit=crop",
  32: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=480&h=360&fit=crop",
  33: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=480&h=360&fit=crop",
  34: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=480&h=360&fit=crop",
  35: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=480&h=360&fit=crop",
  36: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=480&h=360&fit=crop",
  37: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=480&h=360&fit=crop",
  38: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=480&h=360&fit=crop&sat=20",
  39: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=480&h=360&fit=crop&sat=40",
  40: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=480&h=360&fit=crop",
  41: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=480&h=360&fit=crop",
  42: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=480&h=360&fit=crop",
  43: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=480&h=360&fit=crop",
  44: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=480&h=360&fit=crop",
  45: "https://images.unsplash.com/photo-1594737625785-cf58f9a52e6a?w=480&h=360&fit=crop",
  46: "https://images.unsplash.com/photo-1456735190827-d1262f176900?w=480&h=360&fit=crop",
  47: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=480&h=360&fit=crop",
  48: "https://images.unsplash.com/photo-1568667256549-094345857637?w=480&h=360&fit=crop",
  49: "https://images.unsplash.com/photo-1456324501-bdd156bf8e78?w=480&h=360&fit=crop",
  50: "https://images.unsplash.com/photo-1586281380117-5a4d8e1d8c0a?w=480&h=360&fit=crop",
  51: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=480&h=360&fit=crop",
  52: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=480&h=360&fit=crop&sat=-30",
  53: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=480&h=360&fit=crop&sat=-20",
  54: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=480&h=360&fit=crop&sat=-25",
  55: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=480&h=360&fit=crop",
  56: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=480&h=360&fit=crop&sat=30",
  57: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=480&h=360&fit=crop&sat=-40",
  58: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=480&h=360&fit=crop&sat=30",
  59: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=480&h=360&fit=crop&sat=20",
  60: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=480&h=360&fit=crop&sat=35",
  61: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=480&h=360&fit=crop",
  62: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=480&h=360&fit=crop",
  63: "https://images.unsplash.com/photo-1525966223011-a87e74521a8b?w=480&h=360&fit=crop",
  64: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=480&h=360&fit=crop",
  65: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=480&h=360&fit=crop&sat=15",
  66: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=480&h=360&fit=crop&sat=-25",
  67: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=480&h=360&fit=crop",
  68: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=480&h=360&fit=crop",
  69: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=480&h=360&fit=crop",
  70: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=480&h=360&fit=crop&sat=10",
  71: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=480&h=360&fit=crop&sat=-20",
  72: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=480&h=360&fit=crop&sat=25",
  73: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=480&h=360&fit=crop&sat=15",
  74: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=480&h=360&fit=crop",
  75: "https://images.unsplash.com/photo-1578301978018-3005759f48c7?w=480&h=360&fit=crop",
  76: "https://images.unsplash.com/photo-1560421683-6856ea585c78?w=480&h=360&fit=crop",
  77: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=480&h=360&fit=crop",
  78: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=480&h=360&fit=crop",
  79: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=480&h=360&fit=crop",
  80: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=480&h=360&fit=crop",
};

window.PRODUCT_IMAGES = {
  1: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQ14wPH--iThCLcoJz7T94mpgOMH57oUFcXtgRgeAxut81fWF3jf7cs_xTAebDc1SWnwmJJgN62H7QyGXXn4f9BmIgAZeMTLILNKWhMNCeF-WczXlUDr4RMFg&usqp=CAc",
  2: "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAFVwAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAwQAAAQEAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAIAAgAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAFX21kYXQSAAoKGB4wIAwQICBoQDLGCkSAAKKKKFC0gOqt3P6sxmdAPDzsKuRdrFUk2T1I+jWUnRnNjhYOQDUHbIfXv/4iKXCA+vZzlt0w8eQdG5+DFmNoTF6KqmAJEuhStTU6W6miMlHJLF4w4bPHDjwAmY+6MhnGXAhKf3vlEs+t0Lwj9z4rmLIZpWYApgc1pApFAQZajlAn0hKkXE/V/pwSlefcG3hGd4s5ekiZjB10QA9iybXfX95D3jjTeezC8CX7dnmaIcb0e/TgUMtHRRBqFGSVj5dit7cppPUPuvG4GrCB4c4dB3sD9yxvu2NqrK70yar1D9QS60NTFVpA3KmTjY7dRHeZYglay5zjOoYh0uTCPDY/+AVzCqcW0rUkP4VXL18ugKBQGqbNHlMNXRqLoETg7T1CB1gaWW0u4pKtcGFj9uL8z2ax2P+ok9Z1e65NgwvOgOPbFarPPgb6JAbVojPV1hgxQpn+AGmYpG8dCSoSttak4PMIlEQvmfTI6ZR5GOYbX3zYyK1BXExZMxMb/wJDD7SRk0mREKKr2Tp53RFiD7ItFkrb8t0X7As+JiE+dBwDvdTOxvSoxpnLZcDb4hd63kfQhXZodbI44MFAlJLrN3OZ7uYeBj/3a9TfL/08sf5bjVctmW+vpyluPADu6iWFymzEuiehUcnxXZyr7ZvjrTyMI0ckzhHmAAwj2p05AXemPKetNKg466DURddTHQl68cl5FuRUujNiXQ5jA/h4ddhlDcEfqB425ozmeKZcDJ1SiTllgjK4iymGorK9kNyc0vPyDZ5Pa+hEb6/Y+W8P9XFr4KNKHKX29behdkmYaXEK6VqWO/JlGklCpDhc54bfhoeFhaS9g9wcbjQbOVSaPho9nFy0uYoaajdLZc1CC0yBaDTVymn6k9PPQIsw3MTlvCQqJgL2OV+UDTYyleKiL0OlmBS9zb7nPNyICQaDeoOsRgyal92lfjeV1AvuyRGFuwu9/BDXrnBormm2yzXlagfeFgbQFrUcr+orxNieHCYv0E4ErKS+dLHg1gqinSqvNV5HHVLKoU9BoF0MZgRvbzi88ca0nHq+izQelnpVtIOoa5HjQkUNDYw38BuzkOFBj4ks/HohqWa2Dm05/3iRqYVKgvrM3FMP0K5Wb4VrwBAPO7GNorduVypk3yyhGew6n8tje7k+dz8uotBfN1m1BQpVG3Nz+Ut3xCVXfCDxnqz2AHbsqwfOnNSd0lAs4w5EaAN+LlKo55tX+GChHZ/KQpdOGr7lOMgiZSuch7XehAQCbUAkW6Z8BOickR6oYxIYAVlRZNr6UxLam+NfJNgMa+wUqF4OzCI7vTjII0I5uLEilYSzXGpPjXiz1BzlzPxrfiVq/qWtz6Knxiq0UzMFrTvvhOGER2kncFsxr3uieATM1LWtKTyU1ObJO7kip8Tb+IaayXtnAW4P+0fEGqhmgFsLjZ9A5gdrkEo8wfVbuy1WbS47Sq1nsx3EmxSTI9sHNWVj9sUjwXpAN82YxhYFxdmLGxambkjFBD/DIMWTdnBlc1RZ4cb4uMLCJ3Z0fyzQdYw4gwMtJM9mrdRpq3hrW4ok0ki2s74spXWKFEj5ZQLNkCLhq1wBVeMOROiLKHpTKFKhefIBtk5xlkOPncU6kRUtnoP7gKHaYHzyVu6Ds1zxFNOyDrNp+Uq8y7oSEUewRT1xKIYppmQr5XFxgSQaTPKW5aQ4fU/I13Ov/dHhFT71zOM75Q6qrXCcHHuw7m0TwkApHG0PI70dg3Elhyg0APK5OMXzmaasoGmUYjXqg7/6B4puowXV1R4hiKTFNB+CuoVeunCZoA==",
  3: "https://avatars.mds.yandex.net/get-mpic/1045304/img_id6042159544567053638.jpeg/orig",
  4: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQbQHI09YYrxr_MgDUup6WzMJFhSgsGC7RjF2xRYtVlP7EqpE1XEeUXiktLNywveMBkj4AerFB4uLFqUNndbgXNx9qCZof-wViLAQCh_-ODeRIDLqX5QDul&usqp=CAc",
  5: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcS6ELJRSDwptTMLWuUeXrg7FE8avnKPCx3gdqfGDIM3bsn_k8p48WJOy86RoeRMOSK5qBEWZRxT3Q7YfgskYs9ZvdO_7c9iDt4ecaRG-3eYpKTok2pBxnjguarc8rQL0Dl_qvjT2Q&usqp=CAc",
  6: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSl9AWy3u9D7Q22eTJJPw6gyoYBHYcwY_cS_uVf322wxYfNWFlFAdcvt_d4emMUR2jB3C76Zc9f853gFXljIHn-Dq7davc82oIwZ5Yqc2ZsKFicjX9htnodByTiMdj9gncIcpOcEV0&usqp=CAc",
  7: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcT0-tI6FseIkp6VBKThMT-1d4EjrOotj8zIhVsNB9SV4XA6rsgJbFafZ2hR-Q02Ly9msSe22NNqYsZivOxDTJ2xXian5M1mnETk5tuqRXTTR6Px7Q2eFwBphw4vTwdEYq34cWmjPQ&usqp=CAc",
  8: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcT6erqTShqMz0Wc72MquNtmOr-dc8_i4wbv9eE5lqSUfNx0Ub8syWprouG5a9ueXwx5Fql1xNfnIoMGLD7vjZGIklnBoUIdL3ShW8iN1AxC0QEY_2d3gChFRoNy5AbFCRcmaLCilg&usqp=CAc",
  9: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRu9Ho1dFZOjDLWDsw12VdAP2x4Te4r0dLSiE-yZfVd8J-QDc8uFA5Ol4Tpau9Wr35AYr1ufJxFMbxZwleU1pGpIKA-Qs7zbM00skm67iGgCS4hz2PauLaXpQ&usqp=CAc",
  10: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTrDbuj0LouKWWc6FmXeQYgEZf9kHpS4uAO4eK3kcXfBQeutea-EAIZZrkPlambkTcA4HZMGm0gVxfQxuJ2Z0QKWAW5038vvGBF92Fvzm5BieL5IDV3JblHl0CY40jlLFgkp4L79fo&usqp=CAc",
  11: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTHHs3IBfCKtr1zWTVxgExyHR0evYTNm2x3-wC_yPPtFJ2HIcop0m1ylBXFwM0L0EcP6NBGOmprJ45yH9PVdOa07JDigT9FYi6aZx-k-SepUyoAzCb-RfucAQ&usqp=CAc",
  12: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTy7nTcTnqYAumsy_ai2OW1Ew_UGhbFKf2HIv3KWlJTVha0OjMPyYtIaji1bfTpM9gkIRXxAPds2T28AyIJzOKUw1NiNDUcemp8GIOkIS36nKWUEV4VWnRgtr025hQtFbjmZqaAr35Fhw&usqp=CAc",
  13: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBC2kdd7O7okNY7auTR9I9IgM0jeDH5RjtvR-VSS8v13Pra4wYotsQp8g&s=10",
  14: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSz5v2h5CZJlA893TgOpjLHLJAfD65gWwNKy9vGHGgcZVyAoaIi8iU5ptCYA0W9__Dvs_4iKq-4qXVk9cua9u46bZp_X4q6pMYDG3DdA6enUNIYxJ3lz2OmlCPzeMbX-zsvnNSEwQ&usqp=CAc",
  15: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyeYRoc7iUw-8ZVy0_uXDUqMNaCEw2fTpiStDEMAe6qg&s=10",
  16: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxGki3SUJ2H1JmExIQ8YSzeyNvfi7hE43ryUHmL2kpKg&s=10",
  17: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSuVgpJ6iGCtUxi_vHWf6osvFWnhov5-7xWK8RE2brDiS9kpD5Z_6V-gjjr6Ik7BYtxpCcl4l13OmxWcS2lMivQHnq_46Mp4Xt0szNA4gOyHOIzZoKk9C9cWOXkKO_8NkwZK-idYw&usqp=CAc",
  18: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-i_-wsii5DpHNgWYRTqrf72bTIlo-Z2m6BjjYOliBEA&s=10",
  19: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC8STAyo2-K7bErAQlJYG9gO0StSLyHOc08UIJLD_lIg&s=10",
  20: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgCQdV1NPv13_0TgDAPgr6FdBWRuNCAWvtwqZwQaldKQ&s=10",
  21: "https://www.woolworths.co.za/images/elasticera/products/hero/2021-08-27/505565570_BLUE_hero.jpg",
  22: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM1PAUa3PntjfVwn76VF_81KyUZ4Gf1aj3rNtF-BzNGA&s=10",
  23: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqRVJ_yDtYIZq6S-1E0fU8-jT0VPvXyLv7WCJNpFg-3g&s=10",
  24: "https://thefoschini.vtexassets.com/arquivos/ids/223954861-800-1067?v=639057223523100000&width=800&height=1067&aspect=true",
  25: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/298946s.jpg?im=Resize,width=750",
  26: "https://fuelshoes.com/cdn/shop/files/33809766_1_1000x.png?v=1778662450",
  27: "https://cdn11.bigcommerce.com/s-c4af4/images/stencil/1280x1280/products/262/775/Ayra_School_Socks_White_Black_Navy_Grey__33990.1740759378.jpg?c=2",
  28: "https://img01.ztat.net/article/spp-media-p1/12a8dafa4ac94b6eac75080db3421eef/8886aa93e1e44bdda7c6b71a431bf197.jpg?imwidth=1800&filter=packshot",
  29: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRcFGKsTZDj8IWCQuEfqlupS-iVT_iTImGz5eHlmaVyNCAG0624z95UwJ9THgtf4Osf9dp3UcOw40MOuOOD6cUGlPCo3-q2g4mUVIJi6iDWA3wAOdvsGvMp7BrUGAXHfHEel3szgg&usqp=CAc",
  30: "https://images.uzum.uz/cuq77l5pb7f8r31vf38g/t_product_540_high.jpg",
  31: "https://images.uzum.uz/d3hbs6gop562uss3efeg/t_product_540_high.jpg",
  32: "https://images.uzum.uz/d6b9ud5v2sjhfufi8b8g/original.jpg",
  33: "https://images.uzum.uz/d9q973k9g1ku9j5qckpg/t_product_540_high.jpg",
  34: "https://images.uzum.uz/d82738a1146tv06vtns0/t_product_540_high.jpg",
  35: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSyYTpy8t5OvgrG2c7M5kamAn9kFwKO28EjXNnikRuiLx98sfBp7l4K6R0JBBdARlrlOT9Jhe7WcP64fWaglm6YmvaKQoElAfxYPstgds9Miudgc2pEx8-2-gX5dlqq8mPLy14kyA&usqp=CAc",
  36: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVK5TBoVQahh07FMk_Lp-I_ZbprUtXrmIqUYjnuYzpNw&s=10",
  37: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcThw7Wax5CdSQuW08rMiX6hnpFawTY7xjweQVF9AK330KqsjloWJzyyo0J4Bl3xjjIVu-YBXyqubK0RmcRDu3FvgSG4ueoiz5aTnzSFm2jEhvfAgGNVBJccltk5bQjzjyfjNSxFS54&usqp=CAc",
  38: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS6ivpOGbQ2Wo7JplcSNJBguBLGZx3pyrqtFC8Egzq6rA-ymjcSjcGsx_-ZhdpH3ZhrrzdR5YJ6X4WfrAYVFJ0VYXQ5JlOQ1opsd8279wK69YsSBSeg9bSe&usqp=CAc",
  39: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQROSeebGkG0gzhvIIRSelL-Vf_ATZ-xEnl3nPIGGza0Q&s",
  40: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSOBYA34GpLXMyGm4OAvB1hyZttg_fbeOMd8gwyocCRSDPwRjKZrzZxZRPm3GXM5SfOkTUVGfyNG7aFz3qJb_DQKytVyzJpHXGjHfURRFX9RxChBVvZJ-l8iX9GHwFvqECeNEiSKx4&usqp=CAc",
  41: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr_mixsFoXfoCiZrPzh4dyFLaI99NO2jVJ3eUeX-TjDQ&s=10",
  42: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEUsPbCZgxf1E7SiIU1nRo2TwAQ5qBuHDIsu3Efbfv1A&s=10",
  43: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHs1ZcWS_Rv9GNtKjREaYD6NY2dm56upcIp2aCpxlLsA&s=10",
  44: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS777sx36cjS70QN5obo3dTJJus5-kHOgACcNPvn4PUvw&s=10",
  45: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuWIxDxdXpdnZGuhF20MM1mAMOKR0KBPShQY-XTHvNgQ&s=10",
  46: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHs1ZcWS_Rv9GNtKjREaYD6NY2dm56upcIp2aCpxlLsA&s=10",
  47: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSH_OIjKtwGh2yr6oiaVU_n3_sGrI6qDIxYylceAYLZd6HjMLqlLUky7camE4Xx5hfYsXUp_uZGQ3BL0mUJOAyUJZKdYDtU2Rz8XDhGFCC6M0MO8lO_yaAeI3Q1JZyurMvCZgpt3t0&usqp=CAc",
  48: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxZPXD3r3CEU_N2K9W1CQCCfvjcZ9bD9yx4eC6NRfzwA&s=10",
  49: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdgRxaAgO8RB87OB1XOtAxB84cjQAVb3p9_WJ10ZRZcQ&s=10",
  50: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFlB3r43rzCVjKKJMk7mgGr2P9bnZchzbsZtocIsQeEA&s=10",
};
function getProductImage(p) {
  if (!p) return "https://picsum.photos/seed/school/480/360";
  // 1) localStorage (setProductImage yoki admin panel)
  try {
    var custom = JSON.parse(localStorage.getItem("ss_custom_images") || "{}");
    if (custom[p.id]) return custom[p.id];
  } catch (e) {}
  // 2) PRODUCT_IMAGES map (script.js ichida)
  if (window.PRODUCT_IMAGES && window.PRODUCT_IMAGES[p.id])
    return window.PRODUCT_IMAGES[p.id];
  // 3) product.image maydoni
  if (p.image && String(p.image).trim()) return String(p.image).trim();
  // 4) lokal fayl: images/1.jpg yoki images/1.png
  //    (fayl yo'q bo'lsa onerror emoji ko'rsatadi)
  // 5) fallback
  return (
    "https://picsum.photos/seed/schoolstore-" +
    p.id +
    "-" +
    (p.category || "item") +
    "/480/360"
  );
}

/**
 * Rasm o'zgartirish:
 *   setProductImage(1, "images/ryukzak.jpg")
 *   setProductImage(1, "https://example.com/photo.jpg")
 * Brauzer konsolida (F12) ham ishlaydi.
 */
function setProductImage(id, url) {
  id = +id;
  if (!id || !url) {
    console.warn("setProductImage(id, url) — id va rasm link kerak");
    return false;
  }
  url = String(url).trim();
  if (!window.PRODUCT_IMAGES) window.PRODUCT_IMAGES = {};
  window.PRODUCT_IMAGES[id] = url;
  var custom = {};
  try {
    custom = JSON.parse(localStorage.getItem("ss_custom_images") || "{}");
  } catch (e) {
    custom = {};
  }
  custom[id] = url;
  localStorage.setItem("ss_custom_images", JSON.stringify(custom));
  // Barcha kartalardagi img ni yangilash
  document
    .querySelectorAll('.product-card[data-id="' + id + '"] img.product-photo')
    .forEach(function (img) {
      img.style.display = "";
      img.src = url;
    });
  if (typeof initProductSections === "function")
    try {
      initProductSections();
    } catch (e) {}
  if (typeof renderAllProducts === "function")
    try {
      renderAllProducts();
    } catch (e) {}
  if (typeof showToast === "function")
    showToast("Rasm yangilandi #" + id, "success", "🖼️");
  console.log("OK: product", id, "→", url);
  return true;
}
function setProductImages(map) {
  if (!map || typeof map !== "object") return;
  Object.keys(map).forEach(function (id) {
    setProductImage(id, map[id]);
  });
}
window.setProductImage = setProductImage;
window.setProductImages = setProductImages;

function formatPrice(usd) {
  try {
    const rates =
      typeof CURRENCY !== "undefined"
        ? CURRENCY
        : {
            en: { code: "USD", rate: 1 },
            ru: { code: "RUB", rate: 92 },
            uz: { code: "UZS", rate: 12600 },
          };
    const c = rates[currentLang] || rates.en;
    const v = (Number(usd) || 0) * (c.rate || 1);
    if (c.code === "UZS")
      return Math.round(v).toLocaleString("uz-UZ") + " so'm";
    if (c.code === "RUB") return Math.round(v).toLocaleString("ru-RU") + " ₽";
    return "$" + Number(v).toFixed(2);
  } catch (e) {
    return "$" + (Number(usd) || 0).toFixed(2);
  }
}
function getShippingCost(s) {
  return s >= 50 ? 0 : 5.99;
}

const TESTIMONIALS = [
  {
    name: "Sarah M.",
    avatar: "👩",
    stars: 5,
    role: { en: "Parent", uz: "Ota-ona", ru: "Родитель" },
    text: {
      en: "Great quality backpacks!",
      uz: "Sifatli ryukzaklar!",
      ru: "Отличные рюкзаки!",
    },
  },
  {
    name: "James C.",
    avatar: "👨‍🏫",
    stars: 5,
    role: { en: "Teacher", uz: "O'qituvchi", ru: "Учитель" },
    text: {
      en: "Fast shipping and discounts.",
      uz: "Tez yetkazish.",
      ru: "Быстрая доставка.",
    },
  },
  {
    name: "Emily R.",
    avatar: "👩‍🎓",
    stars: 4,
    role: { en: "Student", uz: "Talaba", ru: "Студентка" },
    text: {
      en: "Love the notebooks.",
      uz: "Daftarlarni yaxshi ko'raman.",
      ru: "Люблю тетради.",
    },
  },
];
const BLOG_POSTS = [
  {
    id: 1,
    emoji: "📋",
    date: "Jul 15, 2026",
    title: {
      en: "10 Essential Supplies",
      uz: "10 ta zarur jihoz",
      ru: "10 товаров",
    },
    excerpt: {
      en: "Checklist for school.",
      uz: "Maktab uchun ro'yxat.",
      ru: "Список к школе.",
    },
    category: { en: "Guides", uz: "Qo'llanma", ru: "Гиды" },
  },
  {
    id: 2,
    emoji: "🎒",
    date: "Jul 8, 2026",
    title: {
      en: "Perfect Backpack",
      uz: "Mukammal ryukzak",
      ru: "Идеальный рюкзак",
    },
    excerpt: {
      en: "How to choose.",
      uz: "Qanday tanlash.",
      ru: "Как выбрать.",
    },
    category: { en: "Tips", uz: "Maslahat", ru: "Советы" },
  },
  {
    id: 3,
    emoji: "🌱",
    date: "Jun 28, 2026",
    title: { en: "Eco Stationery", uz: "Ekologik tovarlar", ru: "Эко-товары" },
    excerpt: {
      en: "Planet friendly.",
      uz: "Tabiat uchun.",
      ru: "Для планеты.",
    },
    category: { en: "Eco", uz: "Eko", ru: "Эко" },
  },
];
const TEAM = [
  {
    name: "Alex Rivera",
    avatar: "👨‍💼",
    role: { en: "CEO", uz: "Rahbar", ru: "CEO" },
  },
  {
    name: "Maya Patel",
    avatar: "👩‍💻",
    role: { en: "Product", uz: "Mahsulot", ru: "Продукт" },
  },
  {
    name: "Chris T.",
    avatar: "👨‍🔧",
    role: { en: "Operations", uz: "Operatsiya", ru: "Операции" },
  },
  {
    name: "Sofia N.",
    avatar: "👩‍💼",
    role: { en: "Support", uz: "Yordam", ru: "Поддержка" },
  },
];
const ABOUT_TEXT = {
  en: {
    tag: "Our Story",
    title: "About SchoolStore",
    p1: "Founded in 2015, SchoolStore has grown from a small stationery shop into a trusted nationwide supplier of school essentials.",
    p2: "Our mission is simple: make education more accessible by providing reliable supplies that help children learn, create and succeed.",
    f1: "Free shipping over $50",
    f2: "30-day easy returns",
    f3: "Eco-friendly packaging",
    f4: "Teacher discounts",
    teamTitle: "Meet Our Team",
    galleryTitle: "Our Gallery",
    s1: "Years Experience",
    s2: "Orders Delivered",
    s3: "Schools Served",
    s4: "Average Rating",
  },
  uz: {
    tag: "Bizning hikoya",
    title: "SchoolStore haqida",
    p1: "2015-yilda tashkil etilgan SchoolStore kichik do'kondan butun mamlakat bo'ylab ishonchli maktab jihozlari yetkazib beruvchiga aylandi.",
    p2: "Maqsadimiz oddiy: bolalarga o'rganish, yaratish va muvaffaqiyatga erishish uchun ishonchli jihozlar bilan ta'minlash.",
    f1: "$50 dan yuqori — bepul yetkazish",
    f2: "30 kun ichida qaytarish",
    f3: "Ekologik qadoq",
    f4: "O'qituvchilar uchun chegirma",
    teamTitle: "Jamoamiz bilan tanishing",
    galleryTitle: "Galereyamiz",
    s1: "Yillik tajriba",
    s2: "Yetkazilgan buyurtmalar",
    s3: "Xizmat ko'rsatilgan maktablar",
    s4: "O'rtacha reyting",
  },
  ru: {
    tag: "Наша история",
    title: "О SchoolStore",
    p1: "Основанный в 2015 году, SchoolStore вырос из небольшого магазина в надёжного поставщика школьных товаров по всей стране.",
    p2: "Наша миссия: сделать образование доступнее, предоставляя надёжные товары для учёбы и творчества.",
    f1: "Бесплатная доставка от $50",
    f2: "Возврат 30 дней",
    f3: "Эко-упаковка",
    f4: "Скидка учителям",
    teamTitle: "Познакомьтесь с командой",
    galleryTitle: "Наша галерея",
    s1: "Лет опыта",
    s2: "Доставлено заказов",
    s3: "Школ обслуживаем",
    s4: "Средний рейтинг",
  },
};
const FAQS = [
  {
    q: {
      en: "How do I order via Telegram?",
      uz: "Telegram orqali qanday buyurtma beraman?",
      ru: "Как заказать через Telegram?",
    },
    a: {
      en: "Add products to cart → open cart → tap 'Telegram orqali buyurtma'. The bot opens with your order ready.",
      uz: "Mahsulotlarni savatga qo'shing → Savatni oching → 'Telegram orqali buyurtma' tugmasini bosing. Bot ochiladi va buyurtma tayyor bo'ladi.",
      ru: "Добавьте товары в корзину → откройте корзину → нажмите 'Telegram orqali buyurtma'. Бот откроется с готовым заказом.",
    },
  },
  {
    q: {
      en: "What is the Telegram bot username?",
      uz: "Telegram bot nomi qanday?",
      ru: "Как называется Telegram бот?",
    },
    a: {
      en: "@SchoolStore1bot — also available from the blue button at the bottom right.",
      uz: "@SchoolStore1bot — pastki o'ngdagi ko'k tugma orqali ham ochiladi.",
      ru: "@SchoolStore1bot — также кнопка справа внизу.",
    },
  },
  {
    q: {
      en: "Free shipping?",
      uz: "Yetkazish bepulmi?",
      ru: "Бесплатная доставка?",
    },
    a: {
      en: "Yes, free shipping on orders over $50.",
      uz: "Ha, $50 dan yuqori buyurtmalarda yetkazish bepul.",
      ru: "Да, бесплатно от $50.",
    },
  },
  {
    q: {
      en: "Delivery time in Uzbekistan?",
      uz: "O'zbekistonda yetkazish muddati?",
      ru: "Срок доставки в Узбекистане?",
    },
    a: {
      en: "Tashkent 1-2 days, regions 2-5 days after confirmation.",
      uz: "Toshkent 1-2 kun, viloyatlar 2-5 kun (tasdiqlangandan keyin).",
      ru: "Ташкент 1-2 дня, регионы 2-5 дней.",
    },
  },
  {
    q: {
      en: "Returns & exchange?",
      uz: "Qaytarish va almashtirish?",
      ru: "Возврат и обмен?",
    },
    a: {
      en: "30 days if unused and in original packaging.",
      uz: "30 kun ichida, ishlatilmagan va asl qadoqda.",
      ru: "30 дней, если не использовано.",
    },
  },
  {
    q: {
      en: "Payment methods?",
      uz: "To'lov usullari?",
      ru: "Способы оплаты?",
    },
    a: {
      en: "Cash on delivery, card, Click, Payme. Confirm with the bot.",
      uz: "Yetkazib berganda naqd, karta, Click, Payme. Bot orqali tasdiqlanadi.",
      ru: "Наличные при получении, карта, Click, Payme.",
    },
  },
  {
    q: {
      en: "Can I order without registration?",
      uz: "Ro'yxatdan o'tmasdan buyurtma bera olamanmi?",
      ru: "Можно без регистрации?",
    },
    a: {
      en: "Yes — use Telegram order button. No account needed.",
      uz: "Ha — Telegram buyurtma tugmasidan foydalaning. Hisob kerak emas.",
      ru: "Да — через кнопку Telegram. Аккаунт не нужен.",
    },
  },
  {
    q: {
      en: "Bulk / school orders?",
      uz: "Maktab uchun ulgurji buyurtma?",
      ru: "Оптовые заказы для школ?",
    },
    a: {
      en: "Yes, write to @SchoolStore1bot for special school prices.",
      uz: "Ha, maxsus narxlar uchun @SchoolStore1bot ga yozing.",
      ru: "Да, пишите @SchoolStore1bot для школьных цен.",
    },
  },
];

let cart = JSON.parse(localStorage.getItem("ss_cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("ss_wishlist") || "[]");
let currentPage = 1;
const perPage = 8;
let filteredProducts = [...PRODUCTS];
let appliedPromo = JSON.parse(localStorage.getItem("ss_promo") || "null"); // {code, pct}
const PROMO_CODES = { SCHOOL10: 10, SCHOOL30: 30, SCHOOL50: 50 };

let currentTestimonial = 0;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

const TG_BOT_TOKEN = "8232946992:AAFotRQZd0Ldq2xjRBovx01i0uGtzldxzi0";
const TG_API = `https://api.telegram.org/bot${TG_BOT_TOKEN}`;
const TG_CHAT_ID = "7245146446";
let _tgBusy = false;
function tgSendMessage(chatId, text) {
  // FAQAT 1 marta yuborish (avval 4 ta usul birga ketardi)
  var id = String(
    chatId ||
      localStorage.getItem("ss_tg_chat_id") ||
      TG_CHAT_ID ||
      "7245146446",
  ).trim();
  var token =
    typeof TG_BOT_TOKEN !== "undefined"
      ? TG_BOT_TOKEN
      : "8232946992:AAFotRQZd0Ldq2xjRBovx01i0uGtzldxzi0";
  var key = id + "|" + String(text).slice(0, 80);
  if (!window._tgSent) window._tgSent = {};
  var now = Date.now();
  if (window._tgSent[key] && now - window._tgSent[key] < 15000) {
    console.log("[TG] skip duplicate");
    return;
  }
  window._tgSent[key] = now;
  var url =
    "https://api.telegram.org/bot" +
    token +
    "/sendMessage?chat_id=" +
    encodeURIComponent(id) +
    "&text=" +
    encodeURIComponent(text);
  try {
    var im = new Image();
    im.src = url + "&_=" + now;
  } catch (e) {
    try {
      fetch(url, {
        method: "GET",
        mode: "no-cors",
        cache: "no-store",
        keepalive: true,
      }).catch(function () {});
    } catch (e2) {}
  }
}
function sendOrderToTelegram(order) {
  if (_tgBusy) return;
  _tgBusy = true;
  setTimeout(function () {
    _tgBusy = false;
  }, 2000);
  var items = (order.items || [])
    .map(function (i) {
      return (
        (i.emoji || "•") +
        " " +
        (i.name || "?") +
        " x" +
        (i.qty || 1) +
        " = " +
        formatPrice(i.price || 0)
      );
    })
    .join("\n");
  var text =
    "🛒 YANGI BUYURTMA\n" +
    "🆔 " +
    (order.orderId || "-") +
    "\n" +
    "👤 " +
    (order.user && order.user.name ? order.user.name : "-") +
    "\n" +
    "📧 " +
    (order.user && order.user.email ? order.user.email : "-") +
    "\n" +
    "📱 " +
    (order.phone || "-") +
    "\n" +
    "📍 " +
    (order.addr || "-") +
    "\n" +
    "💳 " +
    (order.pay || "-") +
    "\n\n" +
    items +
    "\n\n✅ " +
    formatPrice(order.total || 0);
  tgSendMessage("7245146446", text);
  // also notify contact style
  console.log("[ORDER]", order.orderId);
}
function showToast(msg, type = "info", icon = "ℹ️") {
  /* showToast_sound_hook */
  try {
    if (type === "success") playSound("success");
    else if (type === "error") playSound("error");
    else playSound("click");
  } catch (e) {}

  let box = $("#toastContainer");
  if (!box) {
    box = document.createElement("div");
    box.id = "toastContainer";
    box.className = "toast-container";
    document.body.appendChild(box);
  }
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.innerHTML = `<span class="toast-icon">${icon}</span><span>${msg}</span>`;
  box.appendChild(el);
  setTimeout(() => {
    el.classList.add("out");
    setTimeout(() => el.remove(), 300);
  }, 2800);
}

function createProductCard(p) {
  const isWish = wishlist.includes(p.id);
  const badge = p.badge
    ? `<span class="product-badge ${p.badge}">${p.badge.toUpperCase()}</span>`
    : "";
  const old = p.oldPrice
    ? `<span class="old">${formatPrice(p.oldPrice)}</span>`
    : "";
  const img = getProductImage(p);
  return `<article class="product-card" data-id="${p.id}">
    <div class="product-img">
      <img class="product-photo" src="${img}" alt="${getProductName(p)}" loading="lazy" decoding="async"
        onerror="this.onerror=null;this.style.display='none';this.parentElement.insertAdjacentHTML('afterbegin','<span class=\'img-fallback\'>${p.emoji || "📦"}<\/span>');">
      ${badge}
      <div class="product-actions">
        <button class="product-action-btn ${isWish ? "wishlisted" : ""}" data-wish="${p.id}" aria-label="Wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWish ? "#ef4444" : "none"}" stroke="${isWish ? "#ef4444" : "currentColor"}" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
        </button>
      </div>
      <button class="quick-view-btn" data-qv="${p.id}">👁</button>
    </div>
    <div class="product-body">
      <div class="product-cat">${getCatLabel(p.category)}</div>
      <h3 class="product-title">${getProductName(p)}</h3>
      <div class="product-rating">${"★".repeat(Math.floor(p.rating))}${"☆".repeat(5 - Math.floor(p.rating))} <span>(${p.reviews})</span></div>
      <div class="product-footer">
        <div class="product-price">${formatPrice(p.price)} ${old}</div>
        <button class="add-to-cart-btn" data-add="${p.id}" aria-label="Add"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg></button>
      </div>
    </div>
  </article>`;
}
function bindProductEvents(container) {
  if (!container) return;
  container.querySelectorAll("[data-add]").forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(+b.dataset.add);
    }),
  );
  container.querySelectorAll("[data-wish]").forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(+b.dataset.wish);
    }),
  );
  container.querySelectorAll("[data-qv]").forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      openQuickView(+b.dataset.qv);
    }),
  );
}

function initProductSections() {
  // 8 ta mahsulot bo'limi — har birida 8 ta kartochka
  var N = 12;
  var groups = [
    {
      grid: "p1Grid",
      title: "p1Title",
      cats: ["bags", "backpacks"],
      titles: {
        uz: "1. Sumkalar va ryukzaklar",
        ru: "1. Сумки и рюкзаки",
        en: "1. Bags & Backpacks",
      },
    },
    {
      grid: "p2Grid",
      title: "p2Title",
      cats: ["notebooks"],
      titles: { uz: "2. Daftarlar", ru: "2. Тетради", en: "2. Notebooks" },
    },
    {
      grid: "p3Grid",
      title: "p3Title",
      cats: ["pens", "pencils", "rulers"],
      titles: {
        uz: "3. Ruchka va qalamlar",
        ru: "3. Ручки и карандаши",
        en: "3. Pens & Pencils",
      },
    },
    {
      grid: "p4Grid",
      title: "p4Title",
      cats: ["uniforms"],
      titles: {
        uz: "4. Maktab formasi",
        ru: "4. Школьная форма",
        en: "4. School Uniforms",
      },
    },
    {
      grid: "p5Grid",
      title: "p5Title",
      cats: ["shoes", "socks"],
      titles: {
        uz: "5. Poyabzal va paypoq",
        ru: "5. Обувь и носки",
        en: "5. Shoes & Socks",
      },
    },
    {
      grid: "p6Grid",
      title: "p6Title",
      cats: ["books", "calculators"],
      titles: {
        uz: "6. Kitoblar va kalkulyator",
        ru: "6. Книги и калькуляторы",
        en: "6. Books & Calculators",
      },
    },
    {
      grid: "p7Grid",
      title: "p7Title",
      cats: ["art", "science"],
      titles: {
        uz: "7. San'at va fan",
        ru: "7. Искусство и наука",
        en: "7. Art & Science",
      },
    },
    {
      grid: "p8Grid",
      title: "p8Title",
      cats: ["cases", "lunchboxes"],
      titles: {
        uz: "8. Aksessuarlar",
        ru: "8. Аксессуары",
        en: "8. Accessories",
      },
    },
  ];
  var used = {};
  groups.forEach(function (g) {
    var el = document.getElementById(g.grid);
    var data = PRODUCTS.filter(function (p) {
      return g.cats.indexOf(p.category) >= 0;
    }).slice(0, N);
    data.forEach(function (p) {
      used[p.id] = true;
    });
    if (el) {
      el.innerHTML = data.map(createProductCard).join("");
      bindProductEvents(el);
    }
    var tEl = document.getElementById(g.title);
    if (tEl) tEl.textContent = g.titles[currentLang] || g.titles.en;
  });
  filteredProducts = PRODUCTS.slice();
  renderAllProducts();
}

function renderAllProducts() {
  const grid = $("#allProducts");
  if (!grid) return;
  const start = (currentPage - 1) * perPage;
  const page = filteredProducts.slice(start, start + perPage);
  if (!page.length) {
    grid.innerHTML =
      '<div class="empty-products" style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-muted)"><p style="font-size:2rem">📦</p><p>Mahsulot topilmadi / No products</p><button type="button" class="btn btn-primary" id="resetFilterBtn">Reset</button></div>';
    var rb = document.getElementById("resetFilterBtn");
    if (rb)
      rb.onclick = function () {
        filteredProducts = [...PRODUCTS];
        currentPage = 1;
        document
          .querySelectorAll("#filterCategories input")
          .forEach(function (c) {
            c.checked = false;
          });
        renderAllProducts();
        initProductSections();
      };
  } else {
    grid.innerHTML = page.map(createProductCard).join("");
    bindProductEvents(grid);
  }
  if ($("#resultsCount"))
    $("#resultsCount").textContent =
      page.length + " / " + filteredProducts.length;
  renderPagination();
}
function renderPagination() {
  const pag = $("#pagination");
  if (!pag) return;
  const total = Math.ceil(filteredProducts.length / perPage) || 1;
  let html = "";
  for (let i = 1; i <= total; i++)
    html += `<button class="page-btn ${i === currentPage ? "active" : ""}" data-page="${i}">${i}</button>`;
  pag.innerHTML = html;
  pag.querySelectorAll("[data-page]").forEach((b) =>
    b.addEventListener("click", () => {
      currentPage = +b.dataset.page;
      renderAllProducts();
      window.scrollTo({
        top: ($("#products")?.offsetTop || 0) - 80,
        behavior: "smooth",
      });
    }),
  );
}

function applyFilters() {
  try {
    var cats = [];
    document
      .querySelectorAll("#filterCategories input:checked")
      .forEach(function (c) {
        cats.push(c.value);
      });
    var minEl = document.getElementById("priceMin");
    var maxEl = document.getElementById("priceMax");
    var minP = minEl ? parseFloat(minEl.value) || 0 : 0;
    var maxP = maxEl ? parseFloat(maxEl.value) || 9999 : 9999;
    if (minP > maxP) {
      var t = minP;
      minP = maxP;
      maxP = t;
    }
    var ratings = [];
    document
      .querySelectorAll("#filterRatings input:checked")
      .forEach(function (c) {
        ratings.push(parseFloat(c.value));
      });
    var sortEl = document.getElementById("sortSelect");
    var sort = sortEl ? sortEl.value : "featured";

    filteredProducts = PRODUCTS.filter(function (p) {
      if (cats.length && cats.indexOf(p.category) === -1) return false;
      if (p.price < minP || p.price > maxP) return false;
      if (ratings.length) {
        var ok = false;
        for (var i = 0; i < ratings.length; i++) {
          if (p.rating >= ratings[i]) {
            ok = true;
            break;
          }
        }
        if (!ok) return false;
      }
      return true;
    });
    if (sort === "price-asc")
      filteredProducts.sort(function (a, b) {
        return a.price - b.price;
      });
    else if (sort === "price-desc")
      filteredProducts.sort(function (a, b) {
        return b.price - a.price;
      });
    else if (sort === "name")
      filteredProducts.sort(function (a, b) {
        return String(a.name).localeCompare(String(b.name));
      });
    else if (sort === "rating")
      filteredProducts.sort(function (a, b) {
        return b.rating - a.rating;
      });

    currentPage = 1;
    if (typeof renderAllProducts === "function") renderAllProducts();

    // Barcha gridlarni yangilash — filter natijasi ko'rinsin
    var show = filteredProducts.slice(0, 8);
    [
      "p1Grid",
      "p2Grid",
      "p3Grid",
      "p4Grid",
      "p5Grid",
      "p6Grid",
      "p7Grid",
      "p8Grid",
    ].forEach(function (gid) {
      var el = document.getElementById(gid);
      if (!el) return;
      if (show.length) {
        el.innerHTML = show.map(createProductCard).join("");
        if (typeof bindProductEvents === "function") bindProductEvents(el);
      } else {
        el.innerHTML =
          '<p style="grid-column:1/-1;text-align:center;padding:24px;opacity:.7">Mahsulot topilmadi</p>';
      }
    });

    var rc = document.getElementById("resultsCount");
    if (rc) rc.textContent = filteredProducts.length + " / " + PRODUCTS.length;

    var prod = document.getElementById("products");
    if (prod)
      try {
        prod.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (e) {}
    if (typeof showToast === "function")
      showToast(filteredProducts.length + " ta mahsulot", "info", "🔎");
  } catch (err) {
    console.error("applyFilters", err);
  }
}

function initFilters() {
  var catBox = document.getElementById("filterCategories");
  if (catBox && typeof CATEGORIES !== "undefined") {
    catBox.innerHTML = CATEGORIES.map(function (c) {
      var label = typeof getCatLabel === "function" ? getCatLabel(c.id) : c.id;
      return (
        '<label class="filter-check"><input type="checkbox" name="fcat" value="' +
        c.id +
        '"> ' +
        label +
        "</label>"
      );
    }).join("");
  }
  var rat = document.getElementById("filterRatings");
  if (rat && !rat.querySelector("input")) {
    rat.innerHTML =
      '<label class="filter-check"><input type="checkbox" value="4"> 4+</label><label class="filter-check"><input type="checkbox" value="4.5"> 4.5+</label>';
  }

  // Har safar to'g'ridan-to'g'ri bog'lash (delegation + direct)
  var panel = document.getElementById("filtersPanel");
  if (panel) {
    panel.querySelectorAll("input, select").forEach(function (el) {
      el.onchange = function () {
        applyFilters();
      };
      if (el.type === "range")
        el.oninput = function () {
          var mn = document.getElementById("priceMinVal");
          var mx = document.getElementById("priceMaxVal");
          var a = document.getElementById("priceMin");
          var b = document.getElementById("priceMax");
          if (mn && a)
            mn.textContent =
              typeof formatPrice === "function"
                ? formatPrice(parseFloat(a.value) || 0)
                : a.value;
          if (mx && b)
            mx.textContent =
              typeof formatPrice === "function"
                ? formatPrice(parseFloat(b.value) || 200)
                : b.value;
          applyFilters();
        };
    });
  }

  var reset = document.getElementById("filterReset");
  if (reset) {
    reset.onclick = function (e) {
      e.preventDefault();
      document
        .querySelectorAll("#filterCategories input, #filterRatings input")
        .forEach(function (c) {
          c.checked = false;
        });
      var pm = document.getElementById("priceMin");
      if (pm) pm.value = 0;
      var px = document.getElementById("priceMax");
      if (px) px.value = 200;
      var ss = document.getElementById("sortSelect");
      if (ss) ss.value = "featured";
      filteredProducts = PRODUCTS.slice();
      currentPage = 1;
      if (typeof renderAllProducts === "function") renderAllProducts();
      if (typeof initProductSections === "function") initProductSections();
      if (typeof showToast === "function")
        showToast("Filter reset", "info", "🔄");
    };
  }

  if (!window._filtersBound) {
    window._filtersBound = true;
    document.addEventListener("change", function (e) {
      var t = e.target;
      if (!t) return;
      if (t.closest && t.closest("#filtersPanel")) applyFilters();
    });
  }
}

function closeFilters() {
  var panel = document.getElementById("filtersPanel");
  if (panel) panel.classList.remove("open");
}

function saveCart() {
  localStorage.setItem("ss_cart", JSON.stringify(cart));
}

function addToCart(id, qty) {
  qty = qty || 1;
  id = +id;
  if (!id) return;
  try {
    if (typeof cart === "undefined" || !Array.isArray(cart))
      window.cart = JSON.parse(localStorage.getItem("ss_cart") || "[]");
  } catch (e) {
    window.cart = [];
  }
  var p = PRODUCTS.find(function (x) {
    return x.id === id;
  });
  if (!p) {
    console.warn("product not found", id);
    return;
  }
  var e = cart.find(function (i) {
    return i.id === id;
  });
  if (e) e.qty += qty;
  else cart.push({ id: id, qty: qty });
  try {
    localStorage.setItem("ss_cart", JSON.stringify(cart));
  } catch (err) {}
  if (typeof renderCart === "function") renderCart();
  if (typeof showToast === "function")
    showToast(getProductName(p), "success", "🛒");
  try {
    if (typeof playSound === "function") playSound("cart");
    var b = document.getElementById("cartCount");
    if (b) {
      b.classList.remove("bump");
      void b.offsetWidth;
      b.classList.add("bump");
    }
  } catch (x) {}
}
function toggleWishlist(id) {
  id = +id;
  if (!id) return;
  try {
    if (typeof wishlist === "undefined" || !Array.isArray(wishlist))
      window.wishlist = JSON.parse(localStorage.getItem("ss_wishlist") || "[]");
  } catch (e) {
    window.wishlist = [];
  }
  var i = wishlist.indexOf(id);
  var on;
  if (i >= 0) {
    wishlist.splice(i, 1);
    on = false;
  } else {
    wishlist.push(id);
    on = true;
  }
  try {
    localStorage.setItem("ss_wishlist", JSON.stringify(wishlist));
  } catch (err) {}
  if (typeof renderWishlist === "function") renderWishlist();
  document.querySelectorAll('[data-wish="' + id + '"]').forEach(function (b) {
    b.classList.toggle("wishlisted", on);
    var s = b.querySelector("svg");
    if (s) {
      s.setAttribute("fill", on ? "#ef4444" : "none");
      s.setAttribute("stroke", on ? "#ef4444" : "currentColor");
    }
  });
  if (typeof showToast === "function")
    showToast(on ? "❤" : "♡", on ? "success" : "info", "❤");
  try {
    if (typeof playSound === "function") playSound(on ? "wish" : "click");
  } catch (x) {}
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  saveCart();
  renderCart();
}
function updateQty(id, d) {
  const i = cart.find((x) => x.id === id);
  if (!i) return;
  i.qty += d;
  if (i.qty <= 0) removeFromCart(id);
  else {
    saveCart();
    renderCart();
  }
}
function renderCart() {
  const body = $("#cartItems"),
    empty = $("#cartEmpty"),
    footer = $("#cartFooter");
  const n = cart.reduce((s, i) => s + i.qty, 0);
  if ($("#cartCount")) $("#cartCount").textContent = n;
  if ($("#cartItemCount")) $("#cartItemCount").textContent = `(${n})`;
  if (!cart.length) {
    if (empty) empty.style.display = "block";
    if (body) body.innerHTML = "";
    if (footer) footer.style.display = "none";
    return;
  }
  if (empty) empty.style.display = "none";
  if (footer) footer.style.display = "block";
  let sub = 0;
  if (body) {
    body.innerHTML = cart
      .map((item) => {
        const p = PRODUCTS.find((x) => x.id === item.id);
        if (!p) return "";
        sub += p.price * item.qty;
        return `<div class="cart-item"><div class="cart-item-img">${p.emoji}</div><div class="cart-item-info"><h4>${getProductName(p)}</h4><div class="cart-item-price">${formatPrice(p.price)} × ${item.qty}</div><div class="cart-item-qty"><button class="qty-btn" data-action="dec" data-id="${p.id}">−</button><span>${item.qty}</span><button class="qty-btn" data-action="inc" data-id="${p.id}">+</button></div></div><button class="cart-item-remove" data-id="${p.id}">×</button></div>`;
      })
      .join("");
    body
      .querySelectorAll(".qty-btn")
      .forEach((b) =>
        b.addEventListener("click", () =>
          updateQty(+b.dataset.id, b.dataset.action === "inc" ? 1 : -1),
        ),
      );
    body
      .querySelectorAll(".cart-item-remove")
      .forEach((b) =>
        b.addEventListener("click", () => removeFromCart(+b.dataset.id)),
      );
  }
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  let discount = 0;
  if (appliedPromo && appliedPromo.pct) {
    discount = sub * (appliedPromo.pct / 100);
  }
  const after = Math.max(0, sub - discount);
  const ship = getShippingCost(after);
  if ($("#cartSubtotal")) $("#cartSubtotal").textContent = formatPrice(sub);
  if ($("#cartDiscountRow")) {
    if (discount > 0) {
      $("#cartDiscountRow").style.display = "flex";
      if ($("#cartDiscount"))
        $("#cartDiscount").textContent = "-" + formatPrice(discount);
    } else {
      $("#cartDiscountRow").style.display = "none";
    }
  }
  if ($("#cartShipping"))
    $("#cartShipping").textContent =
      ship === 0 ? t.free || "Free" : formatPrice(ship);
  if ($("#cartTotal")) $("#cartTotal").textContent = formatPrice(after + ship);
  // cart labels
  if ($("#cartTitleText"))
    $("#cartTitleText").textContent = t.cart_title || t.your_cart || "Cart";
  if ($("#cartEmptyText"))
    $("#cartEmptyText").textContent =
      t.cart_empty_text || t.cart_empty || "Empty";
  if ($("#cartLabelSubtotal"))
    $("#cartLabelSubtotal").textContent = t.subtotal || "Subtotal";
  if ($("#cartLabelShipping"))
    $("#cartLabelShipping").textContent = t.shipping || "Shipping";
  if ($("#cartLabelTotal"))
    $("#cartLabelTotal").textContent = t.total || "Total";
  if ($("#cartLabelDiscount"))
    $("#cartLabelDiscount").textContent = t.cart_discount || "Discount";
  if ($("#cartPromoLabel"))
    $("#cartPromoLabel").textContent = t.cart_promo || "Promo code";
  if ($("#cartPromoInput") && appliedPromo)
    $("#cartPromoInput").value = appliedPromo.code || "";
}

function orderViaTelegram() {
  if (!cart.length) {
    if (typeof showToast === "function")
      showToast(
        currentLang === "uz" ? "Savat bo'sh" : "Cart empty",
        "error",
        "🛒",
      );
    return;
  }
  var lines = cart
    .map(function (item) {
      var p = PRODUCTS.find(function (x) {
        return x.id === item.id;
      });
      if (!p) return null;
      return (
        (p.emoji || "📦") +
        " " +
        getProductName(p) +
        " x" +
        item.qty +
        " = " +
        formatPrice(p.price * item.qty)
      );
    })
    .filter(Boolean);
  var sub = cart.reduce(function (s, i) {
    var p = PRODUCTS.find(function (x) {
      return x.id === i.id;
    });
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  var user = JSON.parse(localStorage.getItem("ss_user") || "null");
  var text = "🛒 SchoolStore BUYURTMA\n";
  if (user) {
    text += "👤 " + (user.name || "") + "\n📧 " + (user.email || "") + "\n";
  }
  text += lines.join("\n") + "\n\n💰 Jami: " + formatPrice(sub);
  text += "\n\nTelefon va manzilni yozing:";
  // Open bot chat for user with prefilled order
  var url = "https://t.me/SchoolStore1bot?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
  if (typeof playSound === "function") playSound("success");
  if (typeof showToast === "function")
    showToast(
      currentLang === "uz"
        ? "Telegram bot ochildi — buyurtmani yuboring"
        : "Telegram bot opened — send the order",
      "success",
      "✈️",
    );
}

function openCart() {
  var side = document.getElementById("cartSidebar");
  var ov = document.getElementById("overlay");
  if (side) {
    side.classList.add("open");
    side.style.transform = "translateX(0)";
    side.style.visibility = "visible";
    side.style.zIndex = "6000";
  }
  if (ov) {
    ov.classList.add("active");
    ov.style.display = "block";
  }
  document.body.style.overflow = "hidden";
  renderCart();
}

function closeCart() {
  var side = document.getElementById("cartSidebar");
  var ov = document.getElementById("overlay");
  if (side) {
    side.classList.remove("open");
    side.style.transform = "translateX(100%)";
    side.style.visibility = "";
  }
  if (ov) {
    // faqat boshqa sidebar ochiq bo'lmasa
    var w = document.getElementById("wishlistSidebar");
    if (!w || !w.classList.contains("open")) {
      ov.classList.remove("active");
      ov.style.display = "none";
      document.body.style.overflow = "";
    }
  } else {
    document.body.style.overflow = "";
  }
}
function closeWishlist() {
  var side = document.getElementById("wishlistSidebar");
  var ov = document.getElementById("overlay");
  if (side) {
    side.classList.remove("open");
    side.style.transform = "translateX(100%)";
    side.style.visibility = "";
  }
  if (ov) {
    var c = document.getElementById("cartSidebar");
    if (!c || !c.classList.contains("open")) {
      ov.classList.remove("active");
      ov.style.display = "none";
      document.body.style.overflow = "";
    }
  } else {
    document.body.style.overflow = "";
  }
}

function initCart() {
  var promoBtn = document.getElementById("tgPromoCartBtn");
  if (promoBtn && !promoBtn._bound) {
    promoBtn._bound = true;
    promoBtn.addEventListener("click", function () {
      openCart();
    });
  }

  renderCart();
  // Event delegation — always works
  if (!window._cartBound) {
    window._cartBound = true;
    document.addEventListener("click", function (e) {
      var t = e.target;
      // Open cart
      if (t.closest && t.closest("#cartBtn")) {
        e.preventDefault();
        e.stopPropagation();
        openCart();
        return;
      }
      // Close cart
      if (t.closest && t.closest("#cartClose, #continueShopping")) {
        e.preventDefault();
        closeCart();
        return;
      }
      // Qty / remove inside cart
      var qty = t.closest && t.closest(".qty-btn");
      if (qty && qty.dataset.id) {
        updateQty(+qty.dataset.id, qty.dataset.action === "inc" ? 1 : -1);
        return;
      }
      var rm = t.closest && t.closest(".cart-item-remove");
      if (rm && rm.dataset.id) {
        removeFromCart(+rm.dataset.id);
        return;
      }
      // Add to cart buttons
      var add = t.closest && t.closest("[data-add]");
      if (add && add.dataset.add) {
        e.preventDefault();
        e.stopPropagation();
        addToCart(+add.dataset.add);
        return;
      }
      // Checkout
      if (t.closest && t.closest("#tgOrderBtn")) {
        e.preventDefault();
        orderViaTelegram();
        return;
      }
      if (t.closest && t.closest("#checkoutBtn")) {
        e.preventDefault();
        var user = JSON.parse(localStorage.getItem("ss_user") || "null");
        if (!user) {
          closeCart();
          if (typeof openAuth === "function") openAuth("register");
          alert(
            currentLang === "uz"
              ? "Avval ro'yxatdan o'ting!"
              : "Please register first!",
          );
          return;
        }
        openCheckoutModal(user);
      }
    });
  }
}

function openCheckoutModal(user) {
  var old = document.getElementById("checkoutModal");
  if (old) old.remove();
  var sub = cart.reduce(function (s, i) {
    var p = PRODUCTS.find(function (x) {
      return x.id === i.id;
    });
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  var disc =
    appliedPromo && appliedPromo.pct ? sub * (appliedPromo.pct / 100) : 0;
  var after = Math.max(0, sub - disc);
  var ship = getShippingCost(after),
    total = after + ship;
  var payL = {
    uz: { card: "💳 Karta", cash: "💵 Naqd", click: "📱 Click / Payme" },
    ru: { card: "💳 Карта", cash: "💵 Наличные", click: "📱 Click / Payme" },
    en: { card: "💳 Card", cash: "💵 Cash", click: "📱 Click / Payme" },
  }[currentLang] || {
    card: "💳 Card",
    cash: "💵 Cash",
    click: "📱 Click / Payme",
  };
  var L = {
    uz: {
      title: "Buyurtma",
      addr: "Manzil",
      phone: "Telefon",
      pay: "To'lov usuli",
      place: "Buyurtma berish",
      ok: "Qabul qilindi!",
    },
    ru: {
      title: "Заказ",
      addr: "Адрес",
      phone: "Телефон",
      pay: "Оплата",
      place: "Оформить",
      ok: "Принято!",
    },
    en: {
      title: "Order",
      addr: "Address",
      phone: "Phone",
      pay: "Payment method",
      place: "Place Order",
      ok: "Order placed!",
    },
  }[currentLang] || {
    title: "Order",
    addr: "Address",
    phone: "Phone",
    pay: "Payment",
    place: "Place Order",
    ok: "OK",
  };
  var items = cart
    .map(function (i) {
      var p = PRODUCTS.find(function (x) {
        return x.id === i.id;
      });
      if (!p) return "";
      return (
        '<div style="display:flex;justify-content:space-between;margin:4px 0"><span>' +
        getProductName(p) +
        " ×" +
        i.qty +
        "</span><strong>" +
        formatPrice(p.price * i.qty) +
        "</strong></div>"
      );
    })
    .join("");
  var m = document.createElement("div");
  m.className = "modal open";
  m.id = "checkoutModal";
  m.innerHTML =
    '<div class="modal-content glass" style="max-width:440px"><button type="button" class="modal-close" id="coX">×</button>' +
    "<h2>" +
    L.title +
    "</h2><p>" +
    user.name +
    " · " +
    user.email +
    "</p>" +
    '<div style="margin:12px 0;padding:12px;border:1px solid var(--border);border-radius:10px">' +
    items +
    "</div>" +
    (disc > 0
      ? '<p style="color:#10b981">-' +
        appliedPromo.pct +
        "% (" +
        appliedPromo.code +
        ")</p>"
      : "") +
    "<p><strong>" +
    formatPrice(total) +
    "</strong></p>" +
    '<form id="coForm">' +
    '<div class="form-group"><label>' +
    L.addr +
    '</label><input id="coAddr" required></div>' +
    '<div class="form-group"><label>' +
    L.phone +
    '</label><input id="coPhone" required placeholder="+998"></div>' +
    '<div class="form-group"><label>' +
    L.pay +
    '</label><select id="coPay">' +
    '<option value="card">' +
    payL.card +
    "</option>" +
    '<option value="cash">' +
    payL.cash +
    "</option>" +
    '<option value="click">' +
    payL.click +
    "</option>" +
    "</select></div>" +
    '<button class="btn btn-primary btn-block" type="submit">' +
    L.place +
    "</button></form></div>";
  document.body.appendChild(m);
  var ov = document.getElementById("overlay");
  if (ov) ov.classList.add("active");
  closeCart();
  document.getElementById("coX").onclick = function () {
    closeAllModals();
    m.remove();
  };
  document.getElementById("coForm").onsubmit = function (e) {
    e.preventDefault();
    var orderId = "SS" + Date.now().toString().slice(-8);
    var addr = document.getElementById("coAddr").value;
    var phone = document.getElementById("coPhone").value;
    var pay = document.getElementById("coPay").value;
    sendOrderToTelegram({
      orderId: orderId,
      user: user,
      addr: addr,
      phone: phone,
      pay: pay,
      items: cart
        .map(function (i) {
          var p = PRODUCTS.find(function (x) {
            return x.id === i.id;
          });
          return p
            ? {
                name: getProductName(p),
                qty: i.qty,
                price: p.price * i.qty,
                emoji: p.emoji,
              }
            : null;
        })
        .filter(Boolean),
      subtotal: sub,
      shipping: ship,
      total: total,
    });
    cart = [];
    saveCart();
    renderCart();
    m.innerHTML =
      '<div class="modal-content glass" style="text-align:center;padding:40px"><div style="font-size:3rem">✅</div><h2>' +
      L.ok +
      "</h2><p>#" +
      orderId +
      "</p><p><strong>" +
      formatPrice(total) +
      '</strong></p><button type="button" class="btn btn-primary" id="coOk">OK</button></div>';
    document.getElementById("coOk").onclick = function () {
      m.remove();
      closeAllModals();
    };
  };
}

function renderWishlist() {
  if ($("#wishlistCount")) $("#wishlistCount").textContent = wishlist.length;
  const body = $("#wishlistItems"),
    empty = $("#wishlistEmpty");
  if (!wishlist.length) {
    if (empty) empty.style.display = "block";
    if (body) body.innerHTML = "";
    return;
  }
  if (empty) empty.style.display = "none";
  if (body) {
    body.innerHTML = wishlist
      .map((id) => {
        const p = PRODUCTS.find((x) => x.id === id);
        if (!p) return "";
        return `<div class="cart-item"><div class="cart-item-img">${p.emoji}</div><div class="cart-item-info"><h4>${getProductName(p)}</h4><div class="cart-item-price">${formatPrice(p.price)}</div><button class="btn btn-sm btn-primary" data-add="${p.id}">${(TRANSLATIONS[currentLang] || TRANSLATIONS.en).add_to_cart}</button></div><button class="cart-item-remove" data-wish-remove="${id}">×</button></div>`;
      })
      .join("");
    body
      .querySelectorAll("[data-add]")
      .forEach((b) =>
        b.addEventListener("click", () => addToCart(+b.dataset.add)),
      );
    body
      .querySelectorAll("[data-wish-remove]")
      .forEach((b) =>
        b.addEventListener("click", () =>
          toggleWishlist(+b.dataset.wishRemove),
        ),
      );
  }
}
function openWishlist() {
  var side = document.getElementById("wishlistSidebar");
  var ov = document.getElementById("overlay");
  if (side) {
    side.classList.add("open");
    side.style.transform = "translateX(0)";
    side.style.visibility = "visible";
    side.style.zIndex = "6000";
  }
  if (ov) {
    ov.classList.add("active");
    ov.style.display = "block";
  }
  document.body.style.overflow = "hidden";
  if (typeof renderWishlist === "function") renderWishlist();
}

function initWishlist() {
  $("#wishlistBtn")?.addEventListener("click", openWishlist);
  $("#wishlistClose")?.addEventListener("click", closeWishlist);
  renderWishlist();
}

function openAuth(tab) {
  tab = tab || "login";
  var m = document.getElementById("authModal");
  if (!m) {
    alert("Auth modal topilmadi");
    return;
  }
  m.classList.add("open");
  m.style.display = "flex";
  m.style.opacity = "1";
  m.style.visibility = "visible";
  m.style.zIndex = "9000";
  var ov = document.getElementById("overlay");
  if (ov) {
    ov.classList.add("active");
    ov.style.display = "block";
    ov.style.zIndex = "8500";
  }
  document.body.style.overflow = "hidden";
  document.querySelectorAll(".auth-tab").forEach(function (t) {
    t.classList.toggle("active", t.getAttribute("data-tab") === tab);
  });
  var lf = document.getElementById("loginForm");
  var rf = document.getElementById("registerForm");
  if (lf) lf.style.display = tab === "login" ? "block" : "none";
  if (rf) rf.style.display = tab === "register" ? "block" : "none";
  setTimeout(initPasswordToggles, 50);
}
function closeAuth() {
  var m = document.getElementById("authModal");
  if (m) {
    m.classList.remove("open");
    m.style.display = "";
    m.style.opacity = "";
    m.style.visibility = "";
  }
  var ov = document.getElementById("overlay");
  if (ov) {
    ov.classList.remove("active");
    ov.style.display = "";
  }
  document.body.style.overflow = "";
}
function updateAuthUI() {
  var user = null;
  try {
    user = JSON.parse(localStorage.getItem("ss_user") || "null");
  } catch (e) {
    user = null;
  }
  var lb = document.getElementById("loginBtn");
  var rb = document.getElementById("registerBtn");
  var t =
    typeof TRANSLATIONS !== "undefined" && TRANSLATIONS[currentLang]
      ? TRANSLATIONS[currentLang]
      : { login: "Kirish", register: "Ro'yxatdan o'tish" };
  if (user && user.name) {
    if (lb) {
      lb.textContent = String(user.name).split(" ")[0];
      lb.onclick = function (e) {
        e.preventDefault();
        if (
          confirm(currentLang === "uz" ? "Chiqishni xohlaysizmi?" : "Logout?")
        ) {
          localStorage.removeItem("ss_user");
          updateAuthUI();
        }
      };
    }
    if (rb) rb.style.display = "none";
  } else {
    if (lb) {
      lb.textContent = t.login || "Kirish";
      lb.style.display = "";
      lb.onclick = function (e) {
        e.preventDefault();
        openAuth("login");
      };
    }
    if (rb) {
      rb.style.display = "";
      rb.textContent = t.register || "Ro'yxatdan o'tish";
      rb.onclick = function (e) {
        e.preventDefault();
        openAuth("register");
      };
    }
  }
}
function initAuth() {
  var loginBtn = document.getElementById("loginBtn");
  var regBtn = document.getElementById("registerBtn");
  if (loginBtn)
    loginBtn.addEventListener("click", function (e) {
      e.preventDefault();
      openAuth("login");
    });
  if (regBtn)
    regBtn.addEventListener("click", function (e) {
      e.preventDefault();
      openAuth("register");
    });
  var closeBtn = document.getElementById("authClose");
  if (closeBtn)
    closeBtn.addEventListener("click", function (e) {
      e.preventDefault();
      closeAuth();
    });

  document.querySelectorAll(".auth-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      document.querySelectorAll(".auth-tab").forEach(function (t) {
        t.classList.remove("active");
      });
      tab.classList.add("active");
      var isL = tab.getAttribute("data-tab") === "login";
      var lf = document.getElementById("loginForm");
      var rf = document.getElementById("registerForm");
      if (lf) lf.style.display = isL ? "block" : "none";
      if (rf) rf.style.display = isL ? "none" : "block";
      setTimeout(initPasswordToggles, 30);
    });
  });

  var loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var email = (
        (document.getElementById("loginEmail") &&
          document.getElementById("loginEmail").value) ||
        ""
      )
        .trim()
        .toLowerCase();
      var password =
        (document.getElementById("loginPassword") &&
          document.getElementById("loginPassword").value) ||
        "";
      var users = [];
      try {
        users = JSON.parse(localStorage.getItem("ss_users") || "[]");
      } catch (err) {
        users = [];
      }
      var f = users.find(function (u) {
        return u.email === email && u.password === password;
      });
      if (!f) {
        alert(
          currentLang === "uz"
            ? "Email yoki parol noto'g'ri. Avval ro'yxatdan o'ting."
            : "Wrong email or password.",
        );
        try {
          if (typeof playSound === "function") playSound("error");
        } catch (x) {}
        return false;
      }
      localStorage.setItem(
        "ss_user",
        JSON.stringify({ name: f.name, email: f.email }),
      );
      updateAuthUI();
      closeAuth();
      if (typeof showToast === "function")
        showToast(
          currentLang === "uz"
            ? "Xush kelibsiz, " + f.name
            : "Welcome, " + f.name,
          "success",
          "✅",
        );
      try {
        if (typeof playSound === "function") playSound("success");
      } catch (x) {}
      return false;
    });
  }

  var regForm = document.getElementById("registerForm");
  if (regForm) {
    regForm.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var name = (
        (document.getElementById("regName") &&
          document.getElementById("regName").value) ||
        ""
      ).trim();
      var email = (
        (document.getElementById("regEmail") &&
          document.getElementById("regEmail").value) ||
        ""
      )
        .trim()
        .toLowerCase();
      var password =
        (document.getElementById("regPassword") &&
          document.getElementById("regPassword").value) ||
        "";
      var confirm =
        (document.getElementById("regConfirm") &&
          document.getElementById("regConfirm").value) ||
        "";
      var agree = document.getElementById("agreeTerms");
      if (!name || !email) {
        alert(
          currentLang === "uz"
            ? "Ism va email kiriting"
            : "Enter name and email",
        );
        return false;
      }
      if (password.length < 6) {
        alert(
          currentLang === "uz"
            ? "Parol kamida 6 ta belgi bo'lsin"
            : "Password min 6 chars",
        );
        return false;
      }
      if (password !== confirm) {
        alert(
          currentLang === "uz" ? "Parollar mos emas" : "Passwords do not match",
        );
        return false;
      }
      if (agree && !agree.checked) {
        alert(
          currentLang === "uz"
            ? "Shartlarga rozilik bildiring"
            : "Accept terms",
        );
        return false;
      }
      var users = [];
      try {
        users = JSON.parse(localStorage.getItem("ss_users") || "[]");
      } catch (err) {
        users = [];
      }
      if (
        users.find(function (u) {
          return u.email === email;
        })
      ) {
        alert(
          currentLang === "uz"
            ? "Bu email band. Kirish qiling."
            : "Email exists. Please login.",
        );
        openAuth("login");
        return false;
      }
      users.push({ name: name, email: email, password: password });
      localStorage.setItem("ss_users", JSON.stringify(users));
      localStorage.setItem(
        "ss_user",
        JSON.stringify({ name: name, email: email }),
      );
      updateAuthUI();
      closeAuth();
      if (typeof showToast === "function")
        showToast(
          currentLang === "uz" ? "Ro'yxatdan o'tdingiz!" : "Registered!",
          "success",
          "🎉",
        );
      try {
        if (typeof playSound === "function") playSound("success");
      } catch (x) {}
      return false;
    });
  }

  updateAuthUI();
  initPasswordToggles();
}

function filterByCategory(cat) {
  if (!cat) return;
  cat = String(cat).toLowerCase().trim();
  var related = {
    bags: ["bags", "backpacks"],
    backpacks: ["backpacks", "bags"],
    pens: ["pens"],
    pencils: ["pencils"],
    notebooks: ["notebooks"],
    uniforms: ["uniforms"],
    shoes: ["shoes", "socks"],
    socks: ["socks", "shoes"],
    books: ["books"],
    calculators: ["calculators"],
    art: ["art"],
    science: ["science"],
    rulers: ["rulers"],
    cases: ["cases"],
    lunchboxes: ["lunchboxes"],
  };
  var cats = related[cat] || [cat];
  filteredProducts = PRODUCTS.filter(function (p) {
    return cats.indexOf(p.category) !== -1;
  });
  currentPage = 1;

  // Sync filter checkboxes
  document.querySelectorAll("#filterCategories input").forEach(function (cb) {
    cb.checked = cats.indexOf(cb.value) !== -1;
  });

  // Update ALL product grids so cards visibly change
  var grids = [
    "p1Grid",
    "p2Grid",
    "p3Grid",
    "p4Grid",
    "p5Grid",
    "p6Grid",
    "p7Grid",
    "p8Grid",
    "allProducts",
    "featuredProducts",
    "bestsellersProducts",
    "newarrivalsProducts",
    "flashsaleProducts",
  ];
  var show = filteredProducts.slice(0, 8);
  if (!show.length) {
    show = PRODUCTS.filter(function (p) {
      return p.category === cat;
    }).slice(0, 8);
  }
  grids.forEach(function (gid) {
    var el = document.getElementById(gid);
    if (!el) return;
    if (gid === "allProducts") {
      renderAllProducts();
      return;
    }
    if (show.length) {
      el.innerHTML = show.map(createProductCard).join("");
      if (typeof bindProductEvents === "function") bindProductEvents(el);
    } else {
      el.innerHTML =
        '<p style="grid-column:1/-1;text-align:center;padding:24px;opacity:.7">Mahsulot topilmadi</p>';
    }
  });

  // Highlight category cards
  document.querySelectorAll(".category-card").forEach(function (c) {
    c.classList.toggle("active", c.getAttribute("data-cat") === cat);
  });

  // Scroll to products section
  var target =
    document.getElementById("products") || document.getElementById("p1Grid");
  if (target) {
    var top = target.getBoundingClientRect().top + window.pageYOffset - 90;
    window.scrollTo({ top: top, behavior: "smooth" });
  }
  if (typeof showToast === "function") {
    showToast(
      (typeof getCatLabel === "function" ? getCatLabel(cat) : cat) +
        ": " +
        filteredProducts.length,
      "info",
      "🔎",
    );
  }
  try {
    if (typeof playSound === "function") playSound("click");
  } catch (x) {}
}

function initCategories() {
  var grid = document.getElementById("categoriesGrid");
  if (grid && typeof CATEGORIES !== "undefined") {
    if (typeof updateCategoryCounts === "function") updateCategoryCounts();
    grid.innerHTML = CATEGORIES.map(function (c) {
      var label = typeof getCatLabel === "function" ? getCatLabel(c.id) : c.id;
      var count =
        c.count ||
        PRODUCTS.filter(function (p) {
          return p.category === c.id;
        }).length;
      return (
        '<div class="category-card" data-cat="' +
        c.id +
        '" role="button" tabindex="0">' +
        '<div class="cat-icon">' +
        (c.emoji || "📦") +
        "</div>" +
        "<h3>" +
        label +
        "</h3>" +
        '<span class="cat-count">' +
        count +
        "</span></div>"
      );
    }).join("");
  }
  if (!window._catClickBound) {
    window._catClickBound = true;
    document.addEventListener("click", function (e) {
      var card =
        e.target.closest && e.target.closest(".category-card[data-cat]");
      if (card) {
        e.preventDefault();
        filterByCategory(card.getAttribute("data-cat"));
        return;
      }
      var link = e.target.closest && e.target.closest("[data-cat]");
      if (link && !link.classList.contains("category-card")) {
        var c = link.getAttribute("data-cat");
        if (c) {
          e.preventDefault();
          filterByCategory(c);
        }
      }
    });
  }
}

function initTestimonials() {
  const track = $("#testimonialsTrack");
  if (!track) return;
  const lang = currentLang || "en";
  track.innerHTML = TESTIMONIALS.map((t) => {
    const text = t.text[lang] || t.text.en,
      role = t.role[lang] || t.role.en;
    return `<div class="testimonial-card"><div class="testimonial-inner"><div class="testimonial-stars">${"★".repeat(t.stars)}</div><p class="testimonial-text">"${text}"</p><div class="testimonial-author"><div class="testimonial-avatar">${t.avatar}</div><div><strong>${t.name}</strong><span>${role}</span></div></div></div></div>`;
  }).join("");
  const dots = $("#testDots");
  if (dots) {
    dots.innerHTML = TESTIMONIALS.map(
      (_, i) =>
        `<button class="slider-dot ${i === 0 ? "active" : ""}" data-i="${i}"></button>`,
    ).join("");
    dots
      .querySelectorAll(".slider-dot")
      .forEach((d) =>
        d.addEventListener("click", () => goToTestimonial(+d.dataset.i)),
      );
  }
  if ($("#testPrev") && !$("#testPrev").dataset.b) {
    $("#testPrev").dataset.b = "1";
    $("#testPrev").addEventListener("click", () =>
      goToTestimonial(currentTestimonial - 1),
    );
  }
  if ($("#testNext") && !$("#testNext").dataset.b) {
    $("#testNext").dataset.b = "1";
    $("#testNext").addEventListener("click", () =>
      goToTestimonial(currentTestimonial + 1),
    );
  }
}
function goToTestimonial(i) {
  const n = TESTIMONIALS.length;
  currentTestimonial = ((i % n) + n) % n;
  const track = $("#testimonialsTrack");
  if (track)
    track.style.transform = `translateX(-${currentTestimonial * 100}%)`;
  $$(".slider-dot").forEach((d, idx) =>
    d.classList.toggle("active", idx === currentTestimonial),
  );
}
function initBlog() {
  const grid = $("#blogGrid");
  if (!grid) return;
  const lang = currentLang || "en";
  grid.innerHTML = BLOG_POSTS.map(
    (p) =>
      `<article class="blog-card"><div class="blog-img">${p.emoji}</div><div class="blog-body"><div class="blog-meta">${p.category[lang] || p.category.en} · ${p.date}</div><h3>${p.title[lang] || p.title.en}</h3><p>${p.excerpt[lang] || p.excerpt.en}</p></div></article>`,
  ).join("");
}
function initTeam() {
  const grid = $("#teamGrid");
  if (!grid) return;
  const lang = currentLang || "en";
  grid.innerHTML = TEAM.map(
    (m) =>
      `<div class="team-card"><div class="team-avatar">${m.avatar}</div><h4>${m.name}</h4><p>${m.role[lang] || m.role.en}</p></div>`,
  ).join("");
  applyAboutI18n();
}
function applyAboutI18n() {
  const a = ABOUT_TEXT[currentLang] || ABOUT_TEXT.en;
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  if ($("#aboutTag")) $("#aboutTag").textContent = a.tag;
  if ($("#aboutTitle")) $("#aboutTitle").textContent = a.title;
  if ($("#aboutP1")) $("#aboutP1").textContent = a.p1;
  if ($("#aboutP2")) $("#aboutP2").textContent = a.p2;
  ["f1", "f2", "f3", "f4"].forEach((k, i) => {
    const el = document.querySelector("#aboutFeat" + (i + 1) + " span");
    if (el && a[k]) el.textContent = a[k];
  });
  if ($("#teamTitle")) $("#teamTitle").textContent = a.teamTitle;
  if ($("#galleryTitle")) $("#galleryTitle").textContent = a.galleryTitle;
  if ($("#statLabel1")) $("#statLabel1").textContent = a.s1;
  if ($("#statLabel2")) $("#statLabel2").textContent = a.s2;
  if ($("#statLabel3")) $("#statLabel3").textContent = a.s3;
  if ($("#statLabel4")) $("#statLabel4").textContent = a.s4;
  if ($("#faqTag")) $("#faqTag").textContent = t.faq_tag || "FAQ";
  if ($("#faqTitle")) $("#faqTitle").textContent = t.section_faq || "FAQ";
  if ($("#faqDesc")) $("#faqDesc").textContent = t.faq_desc || "";
  if ($("#contactTag")) $("#contactTag").textContent = t.contact_tag || "";
  if ($("#contactTitle"))
    $("#contactTitle").textContent = t.section_contact || "Contact";
  if ($("#contactDesc")) $("#contactDesc").textContent = t.contact_desc || "";
  // contact form labels if present
  var cl =
    {
      uz: {
        name: "Ism",
        email: "Email",
        subject: "Mavzu",
        msg: "Xabar",
        send: "Yuborish",
      },
      ru: {
        name: "Имя",
        email: "Email",
        subject: "Тема",
        msg: "Сообщение",
        send: "Отправить",
      },
      en: {
        name: "Name",
        email: "Email",
        subject: "Subject",
        msg: "Message",
        send: "Send",
      },
    }[currentLang] || {};
  var cn = document.querySelector('label[for="cName"], #contactForm label');
  var nt = document.getElementById("newsletterTitle");
  if (nt) nt.textContent = t.newsletter_title || "Stay Updated";
  var nd = document.getElementById("newsletterDesc");
  if (nd) nd.textContent = t.newsletter_desc || "";
  var nb = document.getElementById("newsletterBtn");
  if (nb) nb.textContent = t.newsletter_btn || "Subscribe";
  var ne = document.getElementById("newsletterEmail");
  if (ne)
    ne.placeholder =
      currentLang === "uz"
        ? "Email kiriting"
        : currentLang === "ru"
          ? "Введите email"
          : "Enter your email";
  // promo UI
  if ($("#promoTitle")) $("#promoTitle").textContent = t.promo_title || "Promo";
  if ($("#promoDesc")) $("#promoDesc").textContent = t.promo_desc || "";
  if ($("#randomPromoBtn"))
    $("#randomPromoBtn").textContent = "🎲 " + (t.promo_spin || "Random");
  if ($("#copyPromoBtn"))
    $("#copyPromoBtn").textContent = "📋 " + (t.promo_copy || "Copy");
}
function initGallery() {
  var g = document.getElementById("galleryGrid");
  if (!g) return;
  var ids = [1, 5, 9, 14, 22, 25, 29, 33, 36, 40, 43, 46];
  g.innerHTML = ids
    .map(function (id) {
      var p = PRODUCTS.find(function (x) {
        return x.id === id;
      });
      var src = p
        ? getProductImage(p)
        : "https://picsum.photos/seed/gallery" + id + "/400/400";
      return (
        '<div class="gallery-item"><img src="' +
        src +
        '" alt="gallery" loading="lazy"></div>'
      );
    })
    .join("");
}

function initFAQ() {
  const list = $("#faqList");
  if (!list) return;
  const lang = currentLang || "en";
  list.innerHTML = FAQS.map(
    (f, i) =>
      `<div class="faq-item"><button class="faq-question" aria-expanded="false">${f.q[lang] || f.q.en}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></button><div class="faq-answer"><p>${f.a[lang] || f.a.en}</p></div></div>`,
  ).join("");
  list.querySelectorAll(".faq-question").forEach((btn) =>
    btn.addEventListener("click", () => {
      const item = btn.parentElement,
        open = item.classList.contains("open");
      list
        .querySelectorAll(".faq-item")
        .forEach((i) => i.classList.remove("open"));
      if (!open) item.classList.add("open");
    }),
  );
}
function initContactForm() {
  $("#contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cName")?.value,
      email = $("#cEmail")?.value,
      subject = $("#cSubject")?.value,
      message = $("#cMessage")?.value;
    if (!name || !email || !subject || !message) return;
    tgSendMessage(
      "7245146446",
      `📩 KONTAKT\n👤 ${name}\n📧 ${email}\n📋 ${subject}\n💬 ${message}`,
    );
    showToast(currentLang === "uz" ? "Yuborildi!" : "Sent!", "success", "📩");
    e.target.reset();
  });
}
function initNewsletter() {
  var form = document.getElementById("newsletterForm");
  if (!form || form.dataset.bound) return;
  form.dataset.bound = "1";
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    e.stopPropagation();
    var input = document.getElementById("newsletterEmail");
    var email = ((input && input.value) || "").trim().toLowerCase();
    if (!email) return;
    var sent = JSON.parse(localStorage.getItem("ss_newsletter_sent") || "[]");
    if (sent.indexOf(email) >= 0) {
      if (typeof showToast === "function")
        showToast(
          currentLang === "uz"
            ? "Allaqachon obuna bo'lgansiz"
            : "Already subscribed",
          "info",
          "📬",
        );
      return;
    }
    sent.push(email);
    localStorage.setItem("ss_newsletter_sent", JSON.stringify(sent));
    tgSendMessage("7245146446", "📬 OBUNA\n📧 " + email);
    if (input) input.value = "";
    if (typeof showToast === "function")
      showToast(
        currentLang === "uz" ? "Obuna qilindi!" : "Subscribed!",
        "success",
        "✅",
      );
  });
}

function initCountdown() {
  const end = new Date();
  end.setDate(end.getDate() + 3);
  end.setHours(23, 59, 59);
  const tick = () => {
    const d = end - new Date();
    if (d <= 0) return;
    const days = Math.floor(d / 86400000),
      h = Math.floor((d % 86400000) / 3600000),
      m = Math.floor((d % 3600000) / 60000),
      s = Math.floor((d % 60000) / 1000);
    if ($("#cdDays")) $("#cdDays").textContent = String(days).padStart(2, "0");
    if ($("#cdHours")) $("#cdHours").textContent = String(h).padStart(2, "0");
    if ($("#cdMins")) $("#cdMins").textContent = String(m).padStart(2, "0");
    if ($("#cdSecs")) $("#cdSecs").textContent = String(s).padStart(2, "0");
  };
  tick();
  setInterval(tick, 1000);
}
function initCounters() {
  const nums = document.querySelectorAll(".stat-num[data-count], [data-count]");
  if (!nums.length) return;
  const animate = (el) => {
    if (el.dataset.animated === "1") return;
    const target = parseFloat(el.getAttribute("data-count"));
    if (isNaN(target)) return;
    el.dataset.animated = "1";
    const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    const suffix = el.getAttribute("data-suffix") || "";
    const dur = 1600;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent =
        (decimals ? val.toFixed(decimals) : Math.floor(val).toLocaleString()) +
        suffix;
      if (p < 1) requestAnimationFrame(step);
      else
        el.textContent =
          (decimals
            ? target.toFixed(decimals)
            : Math.floor(target).toLocaleString()) + suffix;
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) animate(e.target);
      });
    },
    { threshold: 0.3 },
  );
  nums.forEach((n) => io.observe(n));
}
function initScrollAnimations() {
  // Barcha elementlarni ko'rsat (buzilib qolmasin)
  document
    .querySelectorAll(
      ".animate-on-scroll, .section, .hero-content, .hero-visual",
    )
    .forEach(function (el) {
      el.classList.add("visible");
    });
  try {
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" },
    );
    document
      .querySelectorAll(".animate-on-scroll, .section")
      .forEach(function (el) {
        obs.observe(el);
      });
  } catch (err) {}
}
function initBackToTop() {
  const btn = $("#backToTop");
  if (!btn) return;
  window.addEventListener("scroll", () =>
    btn.classList.toggle("visible", window.scrollY > 400),
  );
  btn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
}
function initTheme() {
  document.documentElement.setAttribute(
    "data-theme",
    localStorage.getItem("ss_theme") || "light",
  );
  $("#themeToggle")?.addEventListener("click", () => {
    const n =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark";
    document.documentElement.setAttribute("data-theme", n);
    localStorage.setItem("ss_theme", n);
  });
}
function initLoading() {
  var el = document.getElementById("loadingScreen");
  if (el) {
    el.classList.add("hidden");
    setTimeout(function () {
      if (el && el.parentNode) el.remove();
    }, 300);
  }
}
function initNavigation() {
  const toggle = $("#menuToggle"),
    nav = $("#mainNav");
  toggle?.addEventListener("click", () => nav?.classList.toggle("open"));
  $$(".nav-link").forEach((l) =>
    l.addEventListener("click", () => nav?.classList.remove("open")),
  );
}
function initSearch() {
  const input = $("#searchInput"),
    results = $("#searchResults"),
    form = $("#searchForm");
  if (!input || !results) return;

  function matchProduct(p, q) {
    if (!q) return false;
    var name = (p.name || "").toLowerCase();
    var local = "";
    try {
      local = String(getProductName(p) || "").toLowerCase();
    } catch (e) {}
    var cat = (p.category || "").toLowerCase();
    var desc = (p.desc || "").toLowerCase();
    var emoji = p.emoji || "";
    return (
      name.includes(q) ||
      local.includes(q) ||
      cat.includes(q) ||
      desc.includes(q) ||
      emoji.includes(q)
    );
  }

  function renderSearch(q) {
    q = (q || "").trim().toLowerCase();
    if (q.length < 1) {
      results.classList.remove("active");
      results.innerHTML = "";
      return;
    }
    var m = PRODUCTS.filter(function (p) {
      return matchProduct(p, q);
    }).slice(0, 8);
    if (!m.length) {
      results.innerHTML =
        "<div class='search-result-item'><p>" +
        (currentLang === "uz"
          ? "Topilmadi"
          : currentLang === "ru"
            ? "Не найдено"
            : "No results") +
        "</p></div>";
    } else {
      results.innerHTML = m
        .map(function (p) {
          return (
            '<div class="search-result-item" data-id="' +
            p.id +
            '"><span class="search-result-emoji">' +
            (p.emoji || "📦") +
            '</span><div class="search-result-info"><h4>' +
            getProductName(p) +
            "</h4><p>" +
            formatPrice(p.price) +
            "</p></div></div>"
          );
        })
        .join("");
    }
    results.classList.add("active");
  }

  input.addEventListener("input", function () {
    renderSearch(input.value);
  });
  input.addEventListener("focus", function () {
    if (input.value.trim().length >= 1) renderSearch(input.value);
  });

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var q = input.value.trim().toLowerCase();
      if (!q) return;
      // filter main catalog and scroll
      filteredProducts = PRODUCTS.filter(function (p) {
        return matchProduct(p, q);
      });
      currentPage = 1;
      if (typeof renderAllProducts === "function") renderAllProducts();
      results.classList.remove("active");
      var sec = document.getElementById("products");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      if (typeof showToast === "function") {
        showToast(
          (currentLang === "uz" ? "Topildi: " : "Found: ") +
            filteredProducts.length,
          "success",
          "🔍",
        );
      }
    });
  }

  results.addEventListener("click", function (e) {
    var it = e.target.closest(".search-result-item");
    if (it && it.dataset.id) {
      openQuickView(+it.dataset.id);
      results.classList.remove("active");
      input.blur();
    }
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".search-wrapper")) {
      results.classList.remove("active");
    }
  });
}
function trackRecent(id) {
  let r = JSON.parse(localStorage.getItem("ss_recent") || "[]");
  r = r.filter((x) => x !== id);
  r.unshift(id);
  r = r.slice(0, 6);
  localStorage.setItem("ss_recent", JSON.stringify(r));
  const grid = $("#recentlyViewed"),
    sec = $("#recentlyViewedSection");
  if (!grid || !sec) return;
  const items = r.map((i) => PRODUCTS.find((p) => p.id === i)).filter(Boolean);
  if (!items.length) {
    sec.style.display = "none";
    return;
  }
  sec.style.display = "block";
  grid.innerHTML = items.map(createProductCard).join("");
  bindProductEvents(grid);
}
function openQuickView(id) {
  if (typeof trackRecent === "function") trackRecent(id);
  var p = PRODUCTS.find(function (x) {
    return x.id === id;
  });
  if (!p) return;
  var modal = document.getElementById("quickViewModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "quickViewModal";
    modal.className = "modal";
    modal.innerHTML =
      '<div class="modal-content glass quick-view-content"><button type="button" class="modal-close" id="quickViewClose" aria-label="Close">×</button><div class="quick-view-body" id="quickViewBody"></div></div>';
    document.body.appendChild(modal);
  }
  var body = document.getElementById("quickViewBody");
  var img = getProductImage(p);
  var t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  body.innerHTML =
    '<div class="qv-img"><img src="' +
    img +
    '" alt="' +
    getProductName(p) +
    '" style="width:100%;height:240px;object-fit:cover;border-radius:12px"></div>' +
    '<div class="qv-info"><div class="qv-cat">' +
    getCatLabel(p.category) +
    "</div><h2>" +
    getProductName(p) +
    "</h2>" +
    '<div class="qv-rating">' +
    "★".repeat(Math.floor(p.rating)) +
    "</div>" +
    '<div class="qv-price">' +
    formatPrice(p.price) +
    '</div><p class="qv-desc">' +
    (p.desc || "") +
    "</p>" +
    '<div class="qv-actions"><button type="button" class="btn btn-primary" id="qvAdd">' +
    (t.add_to_cart || "Add") +
    "</button></div></div>";
  modal.classList.add("open");
  modal.style.display = "flex";
  var ovl = document.getElementById("overlay");
  if (ovl) {
    ovl.classList.add("active");
    ovl.style.display = "block";
  }
  document.body.style.overflow = "hidden";
  function bindClose() {
    var xb =
      document.getElementById("quickViewClose") ||
      modal.querySelector(".modal-close");
    if (xb) {
      xb.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeAllModals();
        modal.style.display = "none";
      };
    }
  }
  bindClose();
  setTimeout(bindClose, 50);
  var add = document.getElementById("qvAdd");
  if (add)
    add.onclick = function () {
      addToCart(p.id);
    };
}

function initAIChat() {
  const toggle = $("#aiChatToggle"),
    panel = $("#aiChatPanel"),
    input = $("#aiChatInput"),
    form = $("#aiChatForm"),
    msgs = $("#aiChatMessages");
  if (!toggle || !panel) {
    console.warn("AI elements missing");
    return;
  }
  toggle.addEventListener("click", (e) => {
    e.preventDefault();
    panel.classList.toggle("open");
  });
  $("#aiChatClose")?.addEventListener("click", () =>
    panel.classList.remove("open"),
  );
  $$(".ai-quick-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (input) {
        input.value = btn.dataset.q || btn.textContent;
      }
      sendMsg();
    });
  });
  function reply(text) {
    const t = (text || "").toLowerCase();
    const L = currentLang;
    if (/salom|hello|привет|hi /.test(t) || t === "hi") {
      return L === "uz"
        ? "Salom! Maktab jihozlari haqida so'rang 🎒"
        : L === "ru"
          ? "Привет! Спросите о школьных товарах 🎒"
          : "Hi! Ask about school supplies 🎒";
    }
    if (/backpack|ryukzak|рюкзак|sumka|bag/.test(t)) {
      return L === "uz"
        ? "Ryukzaklar Bags bo'limida. Eng yaxshisi: ErgoPro School Backpack."
        : L === "ru"
          ? "Рюкзаки в разделе Bags. Лучший: ErgoPro School Backpack."
          : "Backpacks are in Bags. Top pick: ErgoPro School Backpack.";
    }
    if (/notebook|daftar|тетрад/.test(t)) {
      return L === "uz"
        ? "Daftarlar Notebooks bo'limida."
        : L === "ru"
          ? "Тетради в разделе Notebooks."
          : "Notebooks are in the Notebooks section.";
    }
    if (/sale|chegirma|скидк|flash/.test(t)) {
      return L === "uz"
        ? "Flash Sale bo'limida chegirmalar bor!"
        : L === "ru"
          ? "Скидки в разделе Flash Sale!"
          : "Check Flash Sale for discounts!";
    }
    if (/ship|yetkaz|достав|free/.test(t)) {
      return L === "uz"
        ? "$50 dan yuqori buyurtmalarga yetkazish bepul."
        : L === "ru"
          ? "Бесплатная доставка от $50."
          : "Free shipping on orders over $50.";
    }
    if (/narx|price|цена|cost/.test(t)) {
      return L === "uz"
        ? "Narxlar kartochkada va tanlangan til valyutasida (so'm/₽/$)."
        : L === "ru"
          ? "Цены на карточках в валюте языка."
          : "Prices are on cards in your language currency.";
    }
    return L === "uz"
      ? "Rahmat! Katalogdan tanlang yoki +998 94 018 06 84 ga qo'ng'iroq qiling."
      : L === "ru"
        ? "Спасибо! Выберите в каталоге или звоните."
        : "Thanks! Browse the catalog or call us.";
  }
  function sendMsg() {
    const text = input?.value?.trim();
    if (!text || !msgs) return;
    msgs.innerHTML += `<div class="ai-msg ai-user"><div class="ai-msg-bubble"></div></div>`;
    msgs.lastElementChild.querySelector(".ai-msg-bubble").textContent = text;
    input.value = "";
    msgs.scrollTop = msgs.scrollHeight;
    setTimeout(() => {
      msgs.innerHTML += `<div class="ai-msg ai-bot"><div class="ai-msg-bubble"></div></div>`;
      msgs.lastElementChild.querySelector(".ai-msg-bubble").textContent =
        reply(text);
      msgs.scrollTop = msgs.scrollHeight;
    }, 350);
  }
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMsg();
  });
  input?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMsg();
    }
  });
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("ss_lang", lang);
  document.documentElement.lang = lang;
  $$(".lang-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.lang === lang),
  );
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (t[el.getAttribute("data-i18n")])
      el.textContent = t[el.getAttribute("data-i18n")];
  });
  if ($("#searchInput"))
    $("#searchInput").placeholder = t.search_placeholder || "";
  const map = {
    "#home": t.home,
    "#categories": t.categories,
    "#featured": t.featured,
    "#bestsellers": t.bestsellers,
    "#flashsale": t.flashsale,
    "#blog": t.blog,
    "#about": t.about,
    "#faq": t.faq,
    "#contact": t.contact,
  };
  $$(".nav-list .nav-link").forEach((el) => {
    const h = el.getAttribute("href");
    if (map[h]) {
      const svg = el.querySelector("svg");
      el.textContent = map[h] + " ";
      if (svg) el.appendChild(svg);
    }
  });
  const set = (sel, val) =>
    $$(sel).forEach((el) => {
      if (val) el.textContent = val;
    });
  set("#categories .section-header h2", t.section_categories);
  set("#featured .section-header h2", t.section_featured);
  set("#bestsellers .section-header h2", t.section_bestsellers);
  set("#newarrivals .section-header h2", t.section_new);
  set("#flashsaleTitle, #flashsale .flashsale-content h2", t.section_flash);
  set("#reviews .section-header h2", t.section_reviews);
  set("#blog .section-header h2", t.section_blog);
  set("#aboutTitle, #about .about-content h2", t.section_about);
  set("#faq .section-header h2", t.section_faq);
  set("#contact .section-header h2", t.section_contact);
  set("#products .section-header h2", t.section_products_title);
  const h1 = $(".hero h1");
  if (h1 && t.hero_title) h1.textContent = t.hero_title;
  if ($(".hero-desc")) $(".hero-desc").textContent = t.hero_desc || "";
  if ($(".hero-badge")) $(".hero-badge").textContent = t.hero_badge || "";
  // placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const k = el.getAttribute("data-i18n-placeholder");
    if (t[k]) el.placeholder = t[k];
  });
  // shop buttons
  $$(".hero-actions .btn, #startShopping").forEach((el) => {
    if (el.classList.contains("btn-primary") || el.id === "startShopping")
      el.childNodes.forEach?.((n) => {});
  });
  $$("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (t[k]) el.textContent = t[k];
  });
  // cart / wishlist titles
  const cartH = document.querySelector(".cart-sidebar .cart-header h3");
  if (cartH)
    cartH.childNodes[0] &&
      (cartH.childNodes[0].textContent = (t.your_cart || "Cart") + " ");
  // footer columns
  const footerH = document.querySelectorAll(".footer-col h4");
  if (footerH[0]) footerH[0].textContent = t.footer_shop || "Shop";
  if (footerH[1]) footerH[1].textContent = t.footer_support || "Support";
  if (footerH[2]) footerH[2].textContent = t.footer_company || "Company";
  // newsletter
  const nt = document.querySelector(".newsletter-content h2, .newsletter h2");
  if (nt && t.newsletter_title) nt.textContent = t.newsletter_title;
  const nd = document.querySelector(".newsletter-content p, .newsletter p");
  if (nd && t.newsletter_desc) nd.textContent = t.newsletter_desc;
  const nb = document.querySelector(
    "#newsletterForm button, .newsletter-form button",
  );
  if (nb && t.newsletter_btn) nb.textContent = t.newsletter_btn;
  // AI welcome refresh
  const aw = document.querySelector("#aiChatMessages .ai-bot .ai-msg-bubble");
  if (aw && t.ai_welcome) aw.textContent = t.ai_welcome;
  const at = document.querySelector(".ai-chat-title strong");
  if (at && t.ai_title) at.textContent = t.ai_title;
  const as = document.querySelector(".ai-chat-title small");
  if (as && t.ai_status) as.textContent = t.ai_status;
  if ($("#aiChatInput") && t.ai_placeholder)
    $("#aiChatInput").placeholder = t.ai_placeholder;
  try {
    initProductSections();
    initCategories();
    initFilters();
    initTestimonials();
    initBlog();
    initTeam();
    initFAQ();
    renderCart();
    renderWishlist();
    updateAuthUI();
    if (typeof applyAboutI18n === "function") applyAboutI18n();
    if (typeof updateWhyI18n === "function") updateWhyI18n();
    // buttons already via data-i18n; ensure shop_now etc
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
    const fh = document.querySelector(".filter-header h3");
    if (fh && t.filters) fh.textContent = t.filters;
    const rr = JSON.parse(localStorage.getItem("ss_recent") || "[]");
    if (rr.length && typeof trackRecent === "function") trackRecent(rr[0]);
  } catch (e) {}
}
function initLanguage() {
  // initial
  applyLanguage(currentLang || "uz");
  // all language buttons (top + mobile + settings)
  document.addEventListener("click", function (e) {
    const btn = e.target.closest(".lang-btn, [data-lang]");
    if (!btn || !btn.dataset.lang) return;
    if (
      !btn.classList.contains("lang-btn") &&
      !btn.closest(".lang-switcher") &&
      !btn.closest("#settingsModal")
    )
      return;
    e.preventDefault();
    e.stopPropagation();
    const lang = btn.dataset.lang;
    if (!["uz", "ru", "en"].includes(lang)) return;
    currentLang = lang;
    localStorage.setItem("ss_lang", lang);
    applyLanguage(lang);
    // hard refresh product titles in DOM
    document.querySelectorAll(".product-card").forEach((card) => {
      const id = parseInt(card.dataset.id, 10);
      const p = PRODUCTS.find((x) => x.id === id);
      if (!p) return;
      const title = card.querySelector(".product-title, h3");
      if (title) title.textContent = getProductName(p);
      const cat = card.querySelector(".product-cat");
      if (cat) cat.textContent = getCatLabel(p.category);
      const price = card.querySelector(".product-price");
      if (price) {
        const old = p.oldPrice
          ? `<span class="old">${formatPrice(p.oldPrice)}</span>`
          : "";
        price.innerHTML = formatPrice(p.price) + " " + old;
      }
    });
  });
}

/* Reklama 30s */
let adInt = null,
  adSlideInt = null;
function startReklama() {
  const modal = $("#adModal");
  if (!modal) return;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
  let left = 20,
    skip = 5;
  const timer = $("#adTimer"),
    skipBtn = $("#adSkip"),
    progress = $("#adProgress");
  const slides = [...document.querySelectorAll(".ad-slide")];
  let si = 0;
  if (timer) timer.textContent = "20";
  if (progress) progress.style.width = "0%";
  if (skipBtn) {
    skipBtn.disabled = true;
    skipBtn.textContent = "Skip 5";
  }
  slides.forEach((s, i) => s.classList.toggle("active", i === 0));
  clearInterval(adInt);
  clearInterval(adSlideInt);
  adInt = setInterval(() => {
    left--;
    skip = Math.max(0, skip - 1);
    if (timer) timer.textContent = String(Math.max(0, left));
    if (progress) progress.style.width = ((20 - left) / 20) * 100 + "%";
    if (skipBtn) {
      if (skip > 0) {
        skipBtn.disabled = true;
        skipBtn.textContent = "Skip " + skip;
      } else {
        skipBtn.disabled = false;
        skipBtn.textContent = currentLang === "uz" ? "O'tkazish" : "Skip";
      }
    }
    if (left <= 0) stopReklama();
  }, 1000);
  adSlideInt = setInterval(() => {
    si = (si + 1) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === si));
  }, 6000);
}
function stopReklama() {
  clearInterval(adInt);
  clearInterval(adSlideInt);
  $("#adModal")?.classList.remove("active");
  document.body.style.overflow = "";
}
function initReklama() {
  document.addEventListener("click", (e) => {
    if (e.target.closest("#reklamaBtnTop")) {
      e.preventDefault();
      startReklama();
      return;
    }
    if (e.target.closest("#adSkip")) {
      const b = $("#adSkip");
      if (b && !b.disabled) stopReklama();
      return;
    }
    if (e.target.closest("#adShopBtn")) {
      stopReklama();
      $("#products")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const ig = e.target.closest("#instagramLink,a[aria-label='Instagram']");
    if (ig) {
      e.preventDefault();
      window.open(
        "https://www.instagram.com/schoolstore2026/",
        "_blank",
        "noopener",
      );
    }
  });
}

function promoDayKey() {
  var d = new Date();
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}
function canUsePromoToday() {
  try {
    var used = JSON.parse(localStorage.getItem("ss_promo_used_day") || "null");
    if (!used) return true;
    return used.day !== promoDayKey();
  } catch (e) {
    return true;
  }
}
function markPromoUsedToday(code) {
  localStorage.setItem(
    "ss_promo_used_day",
    JSON.stringify({ day: promoDayKey(), code: code, at: Date.now() }),
  );
}
function setPromo(code) {
  var user = null;
  try {
    user = JSON.parse(localStorage.getItem("ss_user") || "null");
  } catch (e) {
    user = null;
  }
  if (!user) {
    var msg0 =
      currentLang === "uz"
        ? "Avval ro'yxatdan o'ting!"
        : currentLang === "ru"
          ? "Сначала зарегистрируйтесь!"
          : "Please register first!";
    if (typeof showToast === "function") showToast(msg0, "info", "🔐");
    if (typeof openAuth === "function") openAuth("register");
    return false;
  }
  // 1 kunda faqat 1 marta
  if (!canUsePromoToday()) {
    var used = {};
    try {
      used = JSON.parse(localStorage.getItem("ss_promo_used_day") || "{}");
    } catch (e) {}
    var msg1 =
      currentLang === "uz"
        ? "Bugun allaqachon promo ishlatilgan (" +
          (used.code || "") +
          "). Ertaga qayta urinib ko'ring."
        : currentLang === "ru"
          ? "Сегодня промо уже использован (" +
            (used.code || "") +
            "). Завтра снова."
          : "Promo already used today (" +
            (used.code || "") +
            "). Try again tomorrow.";
    if (typeof showToast === "function") showToast(msg1, "error", "⏳");
    var msgEl0 = document.getElementById("cartPromoMsg");
    if (msgEl0) msgEl0.textContent = "⏳ 1/day";
    return false;
  }
  code = String(code || "")
    .trim()
    .toUpperCase();
  var pct = PROMO_CODES[code];
  if (!pct) {
    if (typeof showToast === "function")
      showToast(
        currentLang === "uz" ? "Noto'g'ri kod" : "Invalid code",
        "error",
        "❌",
      );
    return false;
  }
  appliedPromo = { code: code, pct: pct };
  localStorage.setItem("ss_promo", JSON.stringify(appliedPromo));
  markPromoUsedToday(code);
  var el = document.getElementById("promoActiveText");
  if (el) el.textContent = code + " → -" + pct + "%";
  var inp = document.getElementById("cartPromoInput");
  if (inp) inp.value = code;
  var msgEl = document.getElementById("cartPromoMsg");
  if (msgEl) msgEl.textContent = "-" + pct + "% ✓ (1/day)";
  if (typeof renderCart === "function") renderCart();
  if (typeof showToast === "function")
    showToast(code + " (-" + pct + "%)", "success", "🎁");
  try {
    if (typeof playSound === "function") playSound("success");
  } catch (x) {}
  return true;
}

function initPromo() {
  document.querySelectorAll(".promo-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.dataset.code;
      setPromo(code);
      try {
        navigator.clipboard.writeText(code);
      } catch (e) {}
    });
  });
  $("#randomPromoBtn")?.addEventListener("click", () => {
    const codes = Object.keys(PROMO_CODES);
    const code = codes[Math.floor(Math.random() * codes.length)];
    // spin animation
    const chips = document.querySelectorAll(".promo-chip");
    let i = 0,
      n = 12;
    const iv = setInterval(() => {
      chips.forEach((c) => c.classList.remove("spin-active"));
      chips[i % chips.length]?.classList.add("spin-active");
      i++;
      if (i >= n) {
        clearInterval(iv);
        setPromo(code);
        chips.forEach((c) => c.classList.remove("spin-active"));
        chips.forEach((c) => {
          if (c.dataset.code === code) c.classList.add("spin-active");
        });
      }
    }, 80);
  });
  $("#copyPromoBtn")?.addEventListener("click", async () => {
    const code = appliedPromo?.code || "SCHOOL10";
    try {
      await navigator.clipboard.writeText(code);
      showToast(code, "success", "📋");
    } catch (e) {
      showToast(code, "info", "📋");
    }
  });
  $("#cartPromoApply")?.addEventListener("click", () => {
    const code = ($("#cartPromoInput")?.value || "").trim().toUpperCase();
    if (!setPromo(code)) {
      if ($("#cartPromoMsg")) $("#cartPromoMsg").textContent = "❌";
    }
  });
  if (appliedPromo && appliedPromo.code) {
    if ($("#promoActiveText"))
      $("#promoActiveText").textContent =
        appliedPromo.code + " → -" + appliedPromo.pct + "%";
  }
}

function openSettings() {
  const m = $("#settingsModal");
  if (!m) return;
  m.classList.add("open");
  $("#overlay")?.classList.add("active");
  document.body.style.overflow = "hidden";
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  if ($("#settingsTitle"))
    $("#settingsTitle").textContent = "⚙️ " + (t.settings || "Settings");
  if ($("#setLangLabel"))
    $("#setLangLabel").textContent = t.set_lang || "Language";
  if ($("#setThemeLabel"))
    $("#setThemeLabel").textContent = t.set_theme || "Theme";
  if ($("#setCurrencyLabel"))
    $("#setCurrencyLabel").textContent = t.set_currency || "Currency";
  const cur = currentLang === "uz" ? "so'm" : currentLang === "ru" ? "₽" : "$";
  if ($("#setCurrencyInfo"))
    $("#setCurrencyInfo").textContent =
      (currentLang || "en").toUpperCase() + " → " + cur;
  if ($("#setTgChat"))
    $("#setTgChat").value =
      localStorage.getItem("ss_tg_chat_id") || TG_CHAT_ID || "";
  $$("#settingsModal .lang-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.lang === currentLang),
  );
}
function initSettings() {
  $("#settingsBtn")?.addEventListener("click", openSettings);
  $("#settingsClose")?.addEventListener("click", () => {
    $("#settingsModal")?.classList.remove("open");
    $("#overlay")?.classList.remove("active");
    document.body.style.overflow = "";
  });
  $("#setThemeLight")?.addEventListener("click", () => {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("ss_theme", "light");
    showToast("Light", "info", "☀️");
  });
  $("#setThemeDark")?.addEventListener("click", () => {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("ss_theme", "dark");
    showToast("Dark", "info", "🌙");
  });
  $("#setAnimOn")?.addEventListener("click", () => {
    document.documentElement.classList.remove("no-anim");
    localStorage.setItem("ss_anim", "on");
  });
  $("#setAnimOff")?.addEventListener("click", () => {
    document.documentElement.classList.add("no-anim");
    localStorage.setItem("ss_anim", "off");
  });
  $("#setFontS")?.addEventListener("click", () => {
    document.documentElement.style.fontSize = "14px";
    localStorage.setItem("ss_font", "s");
  });
  $("#setFontM")?.addEventListener("click", () => {
    document.documentElement.style.fontSize = "16px";
    localStorage.setItem("ss_font", "m");
  });
  $("#setFontL")?.addEventListener("click", () => {
    document.documentElement.style.fontSize = "18px";
    localStorage.setItem("ss_font", "l");
  });
  $("#setTgSave")?.addEventListener("click", () => {
    const v = $("#setTgChat")?.value?.trim();
    if (v) {
      localStorage.setItem("ss_tg_chat_id", v);
      showToast("OK", "success", "🤖");
    }
  });
  $("#setClearCart")?.addEventListener("click", () => {
    cart = [];
    wishlist = [];
    localStorage.setItem("ss_cart", "[]");
    localStorage.setItem("ss_wishlist", "[]");
    renderCart();
    renderWishlist();
    showToast("Cleared", "info", "🗑️");
  });
  $("#setClearAll")?.addEventListener("click", () => {
    if (confirm("Reset all?")) {
      localStorage.clear();
      location.reload();
    }
  });
  // restore prefs
  if (localStorage.getItem("ss_anim") === "off")
    document.documentElement.classList.add("no-anim");
  const fs = localStorage.getItem("ss_font");
  if (fs === "s") document.documentElement.style.fontSize = "14px";
  if (fs === "l") document.documentElement.style.fontSize = "18px";
  // promo copy
  $("#copyPromoBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("SCHOOL10");
      showToast("SCHOOL10", "success", "📋");
    } catch (e) {
      showToast("SCHOOL10", "info", "📋");
    }
  });
}

$("#overlay")?.addEventListener("click", () => {
  closeCart();
  closeWishlist();
  closeAuth();
  closeFilters();
  $("#settingsModal")?.classList.remove("open");
  $("#quickViewModal")?.classList.remove("open");
  $("#overlay")?.classList.remove("active");
  document.body.style.overflow = "";
});

/* ========== SOUND SYSTEM (Web Audio API) ========== */
var _audioCtx = null;
var _soundOn = localStorage.getItem("ss_sound") !== "off";

function getAudioCtx() {
  if (!_audioCtx) {
    try {
      _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      return null;
    }
  }
  if (_audioCtx.state === "suspended") _audioCtx.resume();
  return _audioCtx;
}

function playTone(freq, dur, type, vol, when) {
  if (!_soundOn) return;
  var ctx = getAudioCtx();
  if (!ctx) return;
  try {
    var t0 = ctx.currentTime + (when || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + (dur || 0.12));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + (dur || 0.12) + 0.02);
  } catch (e) {}
}

function playSound(kind) {
  if (!_soundOn) return;
  switch (kind) {
    case "click":
      playTone(520, 0.06, "triangle", 0.08);
      break;
    case "success":
      playTone(523, 0.08, "sine", 0.12, 0);
      playTone(659, 0.08, "sine", 0.12, 0.08);
      playTone(784, 0.12, "sine", 0.14, 0.16);
      break;
    case "cart":
      playTone(440, 0.07, "square", 0.06);
      playTone(660, 0.1, "square", 0.08, 0.07);
      break;
    case "wish":
      playTone(700, 0.08, "sine", 0.1);
      playTone(900, 0.12, "sine", 0.1, 0.08);
      break;
    case "error":
      playTone(200, 0.15, "sawtooth", 0.08);
      playTone(150, 0.18, "sawtooth", 0.07, 0.1);
      break;
    case "nav":
      playTone(380, 0.05, "triangle", 0.05);
      break;
    case "open":
      playTone(300, 0.08, "sine", 0.07);
      playTone(500, 0.1, "sine", 0.07, 0.06);
      break;
    case "close":
      playTone(400, 0.06, "triangle", 0.05);
      playTone(250, 0.08, "triangle", 0.05, 0.05);
      break;
    case "promo":
      playTone(600, 0.06, "sine", 0.1);
      playTone(800, 0.06, "sine", 0.1, 0.06);
      playTone(1000, 0.1, "sine", 0.12, 0.12);
      break;
    case "type":
      playTone(900 + Math.random() * 200, 0.03, "square", 0.03);
      break;
    default:
      playTone(500, 0.05, "sine", 0.06);
  }
}

function initSounds() {
  // Global click sounds for buttons
  document.addEventListener(
    "click",
    function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest("[data-add], .add-to-cart-btn")) {
        playSound("cart");
        return;
      }
      if (t.closest("[data-wish], .product-action-btn")) {
        playSound("wish");
        return;
      }
      if (t.closest("#checkoutBtn, #coSubmit")) {
        playSound("success");
        return;
      }
      if (
        t.closest(".btn-primary") &&
        !t.closest("form button[type=submit], form .btn-primary")
      ) {
        playSound("success");
        return;
      }
      if (t.closest(".modal-close, .cart-close, #cartClose")) {
        playSound("close");
        return;
      }
      if (t.closest("#cartBtn, #wishlistBtn, #settingsBtn")) {
        playSound("open");
        return;
      }
      if (t.closest(".lang-btn, .nav-link, .category-card, .page-btn")) {
        playSound("nav");
        return;
      }
      if (t.closest(".btn, button, a.btn, .promo-chip, .filter-check")) {
        playSound("click");
        return;
      }
    },
    true,
  );

  // Sound toggle button
  var btn = document.getElementById("soundToggle");
  if (btn) {
    btn.classList.toggle("muted", !_soundOn);
    btn.addEventListener("click", function () {
      _soundOn = !_soundOn;
      localStorage.setItem("ss_sound", _soundOn ? "on" : "off");
      btn.classList.toggle("muted", !_soundOn);
      btn.setAttribute("aria-label", _soundOn ? "Sound on" : "Sound off");
      if (_soundOn) playSound("success");
    });
  }
  // Unlock audio on first gesture
  document.addEventListener("pointerdown", function once() {
    getAudioCtx();
    document.removeEventListener("pointerdown", once);
  });
}

/* Confetti on successful order */
function launchConfetti() {
  var canvas = document.createElement("canvas");
  canvas.id = "confettiCanvas";
  canvas.style.cssText =
    "position:fixed;inset:0;z-index:9999;pointer-events:none;width:100%;height:100%";
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  var parts = [];
  var colors = [
    "#4f46e5",
    "#06b6d4",
    "#f59e0b",
    "#ef4444",
    "#22c55e",
    "#ec4899",
  ];
  for (var i = 0; i < 120; i++) {
    parts.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 100,
      r: 4 + Math.random() * 6,
      c: colors[i % colors.length],
      vx: -2 + Math.random() * 4,
      vy: 2 + Math.random() * 4,
      rot: Math.random() * 360,
      vr: -6 + Math.random() * 12,
    });
  }
  var frames = 0;
  function draw() {
    frames++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parts.forEach(function (p) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.4);
      ctx.restore();
    });
    if (frames < 120) requestAnimationFrame(draw);
    else canvas.remove();
  }
  draw();
  playSound("success");
}

/* Scroll progress bar */
function initScrollProgress() {
  var bar = document.getElementById("scrollProgress");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "scrollProgress";
    document.body.appendChild(bar);
  }
  window.addEventListener(
    "scroll",
    function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      var p = h > 0 ? (scrollY / h) * 100 : 0;
      bar.style.width = p + "%";
    },
    { passive: true },
  );
}

/* Ripple effect */
function initRipples() {
  document.addEventListener("click", function (e) {
    var btn =
      e.target.closest &&
      e.target.closest(
        ".btn, .add-to-cart-btn, .lang-btn, .category-card, .page-btn",
      );
    if (!btn) return;
    var rect = btn.getBoundingClientRect();
    var ripple = document.createElement("span");
    ripple.className = "ripple-fx";
    var size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = e.clientX - rect.left - size / 2 + "px";
    ripple.style.top = e.clientY - rect.top - size / 2 + "px";
    if (getComputedStyle(btn).position === "static")
      btn.style.position = "relative";
    btn.style.overflow = "hidden";
    btn.appendChild(ripple);
    setTimeout(function () {
      ripple.remove();
    }, 600);
  });
}

/* Keyboard shortcuts */
function initHotkeys() {
  document.addEventListener("keydown", function (e) {
    if (e.target.matches("input,textarea,select")) return;
    if (e.key === "c" || e.key === "C") {
      openCart();
      playSound("open");
    }
    if (e.key === "w" || e.key === "W") {
      if (typeof openWishlist === "function") openWishlist();
      playSound("open");
    }
    if (e.key === "/") {
      e.preventDefault();
      var s = document.getElementById("searchInput");
      if (s) {
        s.focus();
        playSound("nav");
      }
    }
  });
}

/* Share product */
function shareProduct(id) {
  var p = PRODUCTS.find(function (x) {
    return x.id === id;
  });
  if (!p) return;
  var name = getProductName(p);
  var text =
    name +
    " — " +
    formatPrice(p.price) +
    " | SchoolStore https://t.me/SchoolStore1bot";
  if (navigator.share) {
    navigator.share({ title: name, text: text }).catch(function () {});
  } else {
    try {
      navigator.clipboard.writeText(text);
      showToast(
        currentLang === "uz" ? "Nusxa olindi" : "Copied",
        "success",
        "📋",
      );
    } catch (e) {
      showToast(text, "info", "🔗");
    }
  }
  playSound("click");
}

/* Cursor trail (subtle) on desktop */
function initCursorTrail() {
  if (matchMedia("(pointer:coarse)").matches) return;
  var dot = document.createElement("div");
  dot.className = "cursor-dot";
  document.body.appendChild(dot);
  var x = 0,
    y = 0,
    tx = 0,
    ty = 0;
  document.addEventListener("mousemove", function (e) {
    tx = e.clientX;
    ty = e.clientY;
  });
  (function loop() {
    x += (tx - x) * 0.18;
    y += (ty - y) * 0.18;
    dot.style.transform = "translate(" + x + "px," + y + "px)";
    requestAnimationFrame(loop);
  })();
}

function initKits() {
  document.querySelectorAll("[data-kit]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var map = {
        1: [1, 5, 86, 88],
        2: [91, 92, 94, 97, 115],
        3: [106, 101, 103, 104],
        4: [120, 118, 84, 86],
      };
      var ids = map[btn.getAttribute("data-kit")] || [1];
      ids.forEach(function (id) {
        if (typeof addToCart === "function") addToCart(id);
      });
      if (typeof playSound === "function") playSound("cart");
      if (typeof showToast === "function")
        showToast(
          currentLang === "uz" ? "To'plam savatga qo'shildi!" : "Kit added!",
          "success",
          "🎁",
        );
      if (typeof openCart === "function") openCart();
    });
  });
}

function initExtras() {
  // Live visitors (fake but lively)
  var lc = document.getElementById("liveCount");
  if (lc) {
    var n = 18 + Math.floor(Math.random() * 20);
    lc.textContent = n;
    setInterval(function () {
      n = Math.max(12, n + Math.floor(Math.random() * 5) - 2);
      lc.textContent = n;
    }, 8000);
  }
  // Days until Sep 1 2026
  var dl = document.getElementById("daysLeft");
  if (dl) {
    var target = new Date("2026-09-01T00:00:00");
    var days = Math.max(0, Math.ceil((target - new Date()) / 86400000));
    dl.textContent = days;
  }
  // Offer chip
  var chip = document.getElementById("offerChip");
  document
    .getElementById("offerChipClose")
    ?.addEventListener("click", function () {
      if (chip) chip.classList.add("hidden");
      localStorage.setItem("ss_offer_hide", "1");
    });
  document
    .getElementById("offerChipBtn")
    ?.addEventListener("click", function () {
      if (typeof setPromo === "function") setPromo("SCHOOL30");
      else if (typeof filterByCategory === "function") {
      }
      if (chip) chip.classList.add("hidden");
    });
  if (localStorage.getItem("ss_offer_hide") === "1" && chip)
    chip.classList.add("hidden");

  // Why section i18n helper on lang change is in applyAboutI18n-ish - update here on load
  updateWhyI18n();
}
function updateWhyI18n() {
  var w =
    {
      uz: {
        tag: "Nima uchun biz?",
        title: "SchoolStore — ishonchli tanlov",
        t1: "Tez yetkazish",
        d1: "Toshkent 24 soat, viloyat 2-3 kun",
        t2: "Sifat kafolati",
        d2: "Original maktab jihozlari",
        t3: "Qulay narx",
        d3: "Chegirma va promo kodlar",
        t4: "Telegram buyurtma",
        d4: "@SchoolStore1bot orqali yordam",
      },
      ru: {
        tag: "Почему мы?",
        title: "SchoolStore — надёжный выбор",
        t1: "Быстрая доставка",
        d1: "Ташкент 24ч, регионы 2-3 дня",
        t2: "Гарантия качества",
        d2: "Оригинальные товары",
        t3: "Выгодные цены",
        d3: "Скидки и промокоды",
        t4: "Заказ в Telegram",
        d4: "Помощь через @SchoolStore1bot",
      },
      en: {
        tag: "Why us?",
        title: "SchoolStore — trusted choice",
        t1: "Fast delivery",
        d1: "Tashkent 24h, regions 2-3 days",
        t2: "Quality guarantee",
        d2: "Original school supplies",
        t3: "Fair prices",
        d3: "Discounts and promo codes",
        t4: "Telegram orders",
        d4: "Help via @SchoolStore1bot",
      },
    }[currentLang] || {};
  if (!w.title) return;
  var map = {
    whyTag: w.tag,
    whyTitle: w.title,
    why1t: w.t1,
    why1d: w.d1,
    why2t: w.t2,
    why2d: w.d2,
    why3t: w.t3,
    why3d: w.d3,
    why4t: w.t4,
    why4d: w.d4,
  };
  Object.keys(map).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.textContent = map[id];
  });
  var live = document.getElementById("liveText");
  if (live) {
    var prefix =
      currentLang === "uz"
        ? "🟢 Hozir saytda"
        : currentLang === "ru"
          ? "🟢 Сейчас на сайте"
          : "🟢 Online now";
    var mid = document.getElementById("liveCount");
    var n = mid ? mid.textContent : "20";
    live.innerHTML =
      prefix +
      ' <strong id="liveCount">' +
      n +
      '</strong> · Telegram: <a href="https://t.me/SchoolStore1bot" target="_blank">@SchoolStore1bot</a>';
  }
}

document.addEventListener("DOMContentLoaded", function () {
  function safe(fn, name) {
    try {
      if (typeof fn === "function") fn();
    } catch (err) {
      console.error("[init]", name || fn, err);
    }
  }
  safe(initLoading, "loading");
  safe(initTheme, "theme");
  safe(initNavigation, "nav");
  safe(initSearch, "search");
  safe(initCart, "cart");
  safe(initWishlist, "wish");
  safe(initAuth, "auth");
  safe(initCategories, "cats");
  safe(initProductSections, "products");
  safe(initFilters, "filters");
  safe(initTestimonials, "reviews");
  safe(initBlog, "blog");
  safe(initTeam, "team");
  safe(initGallery, "gallery");
  safe(initFAQ, "faq");
  safe(initContactForm, "contact");
  safe(initNewsletter, "news");
  safe(initCountdown, "countdown");
  safe(initScrollAnimations, "scroll");
  safe(initBackToTop, "top");
  safe(initLanguage, "lang");
  safe(initAIChat, "ai");
  safe(initReklama, "ad");
  safe(initSettings, "settings");
  safe(initPromo, "promo");
  safe(initCounters, "counters");
  safe(initPasswordToggles, "pwd");
  safe(initKits, "kits");
  safe(initExtras, "extras");
  safe(initSounds, "sounds");
  safe(initScrollProgress, "progress");
  safe(initRipples, "ripple");
  safe(initHotkeys, "hotkeys");
  safe(initCursorTrail, "cursor");
  // Force hero + sections visible
  document
    .querySelectorAll(".animate-on-scroll, .hero-content, .hero-visual")
    .forEach(function (el) {
      el.classList.add("visible");
      el.style.opacity = "1";
      el.style.transform = "none";
    });
});

/* ---- Image editor UI ---- */
(function initImageEditor() {
  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }
  ready(function () {
    var openBtn = document.getElementById("imgEditOpen");
    var panel = document.getElementById("imgEditPanel");
    var closeBtn = document.getElementById("imgEditClose");
    var saveBtn = document.getElementById("imgEditSave");
    var fileInput = document.getElementById("imgEditFile");
    var idInput = document.getElementById("imgEditId");
    var urlInput = document.getElementById("imgEditUrl");
    if (!openBtn || !panel) return;
    openBtn.addEventListener("click", function () {
      panel.style.display = "block";
      openBtn.style.display = "none";
    });
    if (closeBtn)
      closeBtn.addEventListener("click", function () {
        panel.style.display = "none";
        openBtn.style.display = "block";
      });
    if (fileInput) {
      fileInput.addEventListener("change", function () {
        var f = fileInput.files && fileInput.files[0];
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function () {
          urlInput.value = reader.result;
        };
        reader.readAsDataURL(f);
      });
    }
    if (saveBtn) {
      saveBtn.addEventListener("click", function () {
        var id = +(idInput && idInput.value);
        var url = urlInput && urlInput.value.trim();
        if (!id || !url) {
          alert("ID va rasm URL/fayl kerak");
          return;
        }
        if (typeof setProductImage === "function") {
          setProductImage(id, url);
          panel.style.display = "none";
          openBtn.style.display = "block";
        }
      });
    }
  });
})();
