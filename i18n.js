// ===== Languages: UA / EN =====
// Ukrainian text lives in the HTML pages themselves — edit it there.
// English text lives below. Each key matches an attribute in the HTML:
//   data-i18n="key"            → replaces the element's content
//   data-i18n-attr="attr:key"  → replaces an attribute (alt, content, aria-label…)
// A key missing here simply keeps the Ukrainian text.
const TRANSLATIONS = {
  en: {
    // Shared: header + footer
    "nav.home": "Home",
    "nav.price": "Price",
    "nav.info": "Info & Conditions",
    "nav.menu": "Menu",
    "footer.rights": "All rights reserved.",

    // Home
    "index.title": "Anna Polova — Photographer in Warsaw",
    "index.description": "Anna Polova — photographer in Warsaw, Poland. Individual and couple photo sessions.",
    "home.heroAlt": "Featured photograph",
    "home.caption": "Photographer · Warsaw, Poland",
    "home.price": "Price",
    "home.info": "Terms",

    // Price
    "price.title": "Price — Anna Polova Photography",
    "price.description": "Photo session prices in Warsaw: individual (Personal shooting) and couple (Love story).",
    "price.heading": "Price",
    "price.intro1": "For me, every shoot is first and foremost a meeting with a person, not just work.",
    "price.intro2": "It matters to me that you feel comfortable at every stage — from the first message to receiving your finished photos. I'm always here to give advice, help you prepare and answer all your questions, so the whole process feels easy and clear 🤍",
    "price.intro3": "Below you'll find my prices and terms. If none of the packages fits your request, we can always discuss a custom format.",
    "price.hour1": "1 hour",
    "price.hour2": "2 hours",
    "price.personal.sub": "Individual photo session",
    "price.personal.prep": "I'll help at every stage of preparation: idea, location, outfits and props;",
    "price.personal.posing": "I'll guide you with posing during the shoot if you have no experience;",
    "price.love.sub": "Couple photo session",
    "price.love.prep": "I'll help at every stage of preparation: idea, location, outfits and props;",
    "price.love.posing": "I'll guide you with posing and interacting with each other during the shoot if you have no experience;",
    "price.inc.duration": "1 or 2 hours of shooting;",
    "price.inc.shots": "you'll receive 40–80 photos with signature editing and 15–30 with detailed retouching;",
    "price.inc.gallery": "finished photos in an online gallery within 5 days;",
    "price.inc.video": "behind-the-scenes video on the day of the shoot.",
    "price.excludes": "Studio rental, stylist and make-up artist are not included in the price.",
    "price.formats.title": "Session length",
    "price.formats.h1.desc": "Ideal for a shoot in one location and one mood, with several outfits.",
    "price.formats.h1.shots": "40 photos with signature editing and 15 with detailed retouching.",
    "price.formats.h2.desc": "The most comfortable format for capturing several stories in different moods, with 3–4 changes of outfit and location. I recommend it if this is your first photo session: you'll have more time to open up and feel at ease in front of the camera.",
    "price.formats.h2.shots": "80 photos with signature editing and 30 with detailed retouching.",
    "price.termsLink": 'Booking terms and conditions are on the <a href="info.html" style="border-bottom:1px solid var(--ink);">Info &amp; Conditions</a> page.',

    // Info & Conditions
    "info.title": "Info & Conditions — Anna Polova Photography",
    "info.description": "Booking terms: prepayment, rescheduling, editing time and online gallery.",
    "info.heading": "Booking terms & conditions",
    "info.lead": "To book a date, a prepayment of 100 zł is required. It confirms our agreement and is non-refundable. If needed, the shoot can be rescheduled once, provided you let me know at least 24 hours in advance.",
    "info.important": "Important details",
    "info.studio": "photo studio rental is paid separately;",
    "info.transfer": "travel costs are paid extra if the shoot takes place outside the city.",
    "info.delivery": "You'll receive your finished photos within 5 working days after the shoot.",
    "info.publish": "If you'd prefer your photos not to be published, just let me know in advance.",
    "info.extra": "If you wish, you can order more retouched photos or a faster turnaround — we'll discuss this individually.",
    "info.signoff": "Looking forward to seeing you ❤️",
  },
};

(function () {
  const LANGS = ["uk", "en"];
  const STORAGE_KEY = "lang";

  const contentEls = document.querySelectorAll("[data-i18n]");
  const attrEls = document.querySelectorAll("[data-i18n-attr]");
  const switchBtns = document.querySelectorAll(".lang-switch [data-lang]");

  // "alt:home.heroAlt; content:x" → [["alt", "home.heroAlt"], ["content", "x"]]
  const attrPairs = (el) =>
    el.dataset.i18nAttr.split(";").map((pair) => pair.split(":").map((s) => s.trim()));

  // Remember the Ukrainian originals so switching back needs no reload.
  const originalHtml = new Map();
  const originalAttrs = new Map();
  contentEls.forEach((el) => originalHtml.set(el, el.innerHTML));
  attrEls.forEach((el) => {
    const saved = {};
    attrPairs(el).forEach(([attr]) => (saved[attr] = el.getAttribute(attr)));
    originalAttrs.set(el, saved);
  });

  function apply(lang) {
    const dict = TRANSLATIONS[lang] || {};
    document.documentElement.lang = lang;
    contentEls.forEach((el) => {
      const key = el.dataset.i18n;
      el.innerHTML = key in dict ? dict[key] : originalHtml.get(el);
    });
    attrEls.forEach((el) => {
      attrPairs(el).forEach(([attr, key]) => {
        el.setAttribute(attr, key in dict ? dict[key] : originalAttrs.get(el)[attr]);
      });
    });
    switchBtns.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang)));
  }

  function save(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked — ignore */ }
  }

  function pickLang() {
    // 1) explicit link: page.html?lang=en
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(fromUrl)) { save(fromUrl); return fromUrl; }
    // 2) the visitor's earlier choice
    let saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    if (LANGS.includes(saved)) return saved;
    // 3) first visit: Ukrainian/Russian browser → UA, anything else → EN
    const browser = (navigator.language || "").slice(0, 2).toLowerCase();
    return browser === "uk" || browser === "ru" ? "uk" : "en";
  }

  apply(pickLang());

  switchBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      save(btn.dataset.lang);
      apply(btn.dataset.lang);
    })
  );
})();
