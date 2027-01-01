/* Core: data layer, 3 languages, helpers, WhatsApp, bag. Shared by the site and the control panel. */
(function () {
  const M = (window.MM = window.MM || {});
  const KEY = "mm.content.v1";
  M.LANGS = { ar: { dir: "rtl", label: "العربية", short: "ع" }, en: { dir: "ltr", label: "English", short: "EN" }, ckb: { dir: "rtl", label: "کوردی", short: "کو" } };

  M.esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  M.clone = (o) => JSON.parse(JSON.stringify(o));
  const isObj = (o) => o && typeof o === "object" && !Array.isArray(o);
  M.merge = function merge(base, over) {
    if (!isObj(over)) return base;
    for (const k of Object.keys(over)) {
      if (isObj(base[k]) && isObj(over[k])) merge(base[k], over[k]);
      else base[k] = over[k];
    }
    return base;
  };
  const MEM = {};
  M.store = {
    get(k, d) { try { const v = localStorage.getItem(k); if (v != null) return JSON.parse(v); } catch (e) {} return k in MEM ? JSON.parse(MEM[k]) : d; },
    set(k, v) { MEM[k] = JSON.stringify(v); try { localStorage.setItem(k, MEM[k]); } catch (e) {} },
    sget(k) { try { const v = sessionStorage.getItem(k); if (v != null) return v; } catch (e) {} return MEM["s:" + k] || null; },
    sset(k, v) { MEM["s:" + k] = v; try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- data: server API first, then this browser, then defaults ---------- */
  M.api = false;
  M.root = function () {
    const p = location.pathname;
    return p.includes("/admin/") ? p.slice(0, p.indexOf("/admin/") + 1) : p.slice(0, p.lastIndexOf("/") + 1);
  };
  M.load = async function () {
    let data = null;
    if (/^https?:$/.test(location.protocol)) {
      try {
        const r = await fetch(M.root() + "api/content", { cache: "no-store" });
        if (r.ok && (r.headers.get("content-type") || "").includes("json")) { data = await r.json(); M.api = true; }
      } catch (e) {}
    }
    if ((!data || !data.company) && /^https?:$/.test(location.protocol)) {
      try { const r = await fetch(M.root() + "data/content.json?t=" + Date.now(), { cache: "no-store" }); if (r.ok) { const j = await r.json(); if (j && j.company) { data = j; M.published = true; } } } catch (e) {}
    }
    if (!data || !data.company) data = M.store.get(KEY, null);
    const def = M.clone(window.MM_DEFAULT);
    M.data = M.merge(def, data || {});
    if (data && Array.isArray(data.products)) M.data.products = data.products;
    return M.data;
  };
  M.saveLocal = (d) => M.store.set(KEY, d);
  M.track = function (type, info) {
    if (!M.data || M.data.whatsapp.track === false || !M.api) return;
    try { navigator.sendBeacon(M.root() + "api/event", new Blob([JSON.stringify(Object.assign({ type, lang: M.lang }, info || {}))], { type: "application/json" })); } catch (e) {}
  };

  /* ---------- language ---------- */
  M.lang = "ar";
  M.initLang = function () {
    const q = new URLSearchParams(location.search).get("lang");
    const saved = M.store.get("mm.lang", null);
    M.lang = M.LANGS[q] ? q : M.LANGS[saved] ? saved : (M.data && M.LANGS[M.data.look.defaultLang] ? M.data.look.defaultLang : "ar");
    M.applyLang();
  };
  M.applyLang = function () {
    const h = document.documentElement;
    h.lang = M.lang; h.dir = M.LANGS[M.lang].dir; h.dataset.lang = M.lang;
  };
  M.setLang = function (l) { M.lang = l; M.store.set("mm.lang", l); M.applyLang(); document.dispatchEvent(new Event("mm:lang")); };
  M.L = function (o) {
    if (o == null) return "";
    if (typeof o !== "object") return String(o);
    return o[M.lang] || o.ar || o.en || o.ckb || "";
  };
  /* *word* → highlight; new line → <br> */
  M.hl = (v) => M.esc(v).replace(/\*([^*\n]+)\*/g, '<em class="hl">$1</em>').replace(/\*/g, "").replace(/\n/g, "<br>");
  M.plain = (v) => String(v == null ? "" : v).replace(/\*/g, "");
  M.t = (k) => {
    const o = M.data && M.data.ui && M.data.ui[M.lang];
    return (o && o[k]) || (M.UI[M.lang] && M.UI[M.lang][k]) || M.UI.ar[k] || k;
  };
  M.num = (n) => Number(n || 0).toLocaleString("en-US");
  M.money = (n) => M.num(n) + " " + M.L(M.data.shop.currency);
  /* price of a product: { now, was, pct, show }.  was = price before discount (0 = none) */
  M.price = function (p) {
    const base = Number(p.price) || 0, sh = M.data.shop, sale = Number(p.salePrice) || 0;
    let now = base, was = 0;
    if (sale > 0 && sale < base) { now = sale; was = base; }
    else if (sh.sale && sh.sale.on && Number(sh.sale.percent) > 0 && base > 0) { now = Math.round((base * (100 - Number(sh.sale.percent))) / 100 / 250) * 250; was = base; }
    const show = M.data.look.showPrices !== false && !p.hidePrice && base > 0;
    return { now, was, pct: was ? Math.round((1 - now / was) * 100) : 0, show };
  };
  M.onSale = (p) => { const x = M.price(p); return x.show && x.was > 0; };

  /* Interface words. Every one of them can be overridden from the panel (Interface texts). */
  M.UI = {
    ar: {
      home: "الرئيسية", men: "رجالي", women: "نسائي", contact: "تواصل معنا", menu: "القائمة", close: "إغلاق", lang: "اللغة",
      bag: "سلة الطلب", bag_empty: "السلة فارغة", bag_empty_sub: "اختار بدلتك من المعرض", add_bag: "أضف للسلة", added: "انضافت للسلة",
      order_wa: "اطلب عبر واتساب", order_now: "اطلب الآن", details: "التفاصيل", view: "عرض",
      size: "القياس", size_first: "اختار القياس أول", qty: "العدد", color: "اللون", other_colors: "ألوان أخرى", price: "السعر", delivery: "التوصيل", total: "المجموع", subtotal: "مجموع القطع",
      pieces3: "ثلاث قطع", remove: "حذف", your_name: "الاسم الكامل", your_phone: "رقم الهاتف", gov: "المحافظة", choose_gov: "اختر المحافظة", address: "المنطقة وأقرب نقطة دالة", note: "ملاحظة (اختياري)",
      send_order: "إرسال الطلب عبر واتساب", cod: "الدفع نقداً عند الاستلام", form_err: "كمّل المعلومات المؤشرة بالأحمر", phone_err: "رقم الهاتف لازم يكون عراقي مثل 07xxxxxxxxx",
      order_ready: "انفتح واتساب برسالة طلبك، اضغط إرسال هناك", drag: "اسحب للتدوير", prev: "السابق", next: "التالي",
      scroll: "مرّر", d_material: "القماش", d_care: "العناية", d_fit: "القصّة والقياس", d_origin: "المصدر", watch: "شاهد", sound: "الصوت", follow: "تابعنا", call: "اتصال", map: "افتح الخريطة", location: "موقعنا", phone: "الهاتف", whatsapp: "واتساب", hours: "أوقات العمل",
      rights: "جميع الحقوق محفوظة", all: "الكل", cat_all: "كل الفئات", sec_men: "قسم الرجال", sec_women: "قسم النساء", soon: "قريباً", browse: "تصفّح", back_cats: "رجوع للفئات", items: "قطعة", from: "يبدأ من", ask_wa: "اسألنا على واتساب", hello_wa: "مرحباً {company}، عندي استفسار.",
      v_front: "أمام", v_side: "جانب", v_back: "خلف", legal: "القانونية", legal_who: "صاحب المتجر", updated: "آخر تحديث", terms: "الشروط والأحكام", returns: "سياسة الاستبدال والإرجاع", privacy: "سياسة الخصوصية", agree_pre: "بإرسال الطلب أنت توافق على", anatomy: "تشريح البدلة", parts: "أجزاء البدلة", pick_color: "اختار اللون", go_store: "اذهب إلى المتجر", pages: "الصفحات", left_n: "باقي {n} بس", size_out: "نفذ", coming: "قريباً", see_all: "شوف كل التشكيلة", tap_point: "اضغط على النقطة", sizes_line: "القياسات", delivery_all: "توصيل لكل المحافظات", shop: "المتجر", store: "المتجر", sale: "تخفيض", sale_only: "التخفيضات", sold_out: "نفذت الكمية", price_req: "السعر عند الطلب", slide_order: "اسحب للطلب عبر واتساب", sort: "ترتيب", sort_def: "الافتراضي", sort_low: "الأرخص أولاً", sort_high: "الأغلى أولاً", enter: "ادخل", save_pct: "وفّر", chapter: "الفصل", open_door: "افتح", under_light: "تحت الضوء", view_all: "شوف الرف كامل", no_items: "ماكو قطع بهذا التصنيف حالياً"
    },
    en: {
      home: "Home", men: "Men", women: "Women", contact: "Contact", menu: "Menu", close: "Close", lang: "Language",
      bag: "Order bag", bag_empty: "Your bag is empty", bag_empty_sub: "Pick a suit from the showroom", add_bag: "Add to bag", added: "Added to your bag",
      order_wa: "Order on WhatsApp", order_now: "Order now", details: "Details", view: "View",
      size: "Size", size_first: "Choose a size first", qty: "Qty", color: "Colour", other_colors: "Other colours", price: "Price", delivery: "Delivery", total: "Total", subtotal: "Items",
      pieces3: "Three-piece", remove: "Remove", your_name: "Full name", your_phone: "Phone number", gov: "Governorate", choose_gov: "Choose governorate", address: "Area and nearest landmark", note: "Note (optional)",
      send_order: "Send order on WhatsApp", cod: "Cash on delivery", form_err: "Please complete the fields marked in red", phone_err: "Use an Iraqi number such as 07xxxxxxxxx",
      order_ready: "WhatsApp opened with your order, press send there", drag: "Drag to turn", prev: "Previous", next: "Next",
      scroll: "Scroll", d_material: "Fabric", d_care: "Care", d_fit: "Fit & size", d_origin: "Origin", watch: "Watch", sound: "Sound", follow: "Follow us", call: "Call", map: "Open map", location: "Find us", phone: "Phone", whatsapp: "WhatsApp", hours: "Opening hours",
      rights: "All rights reserved", all: "All", cat_all: "All categories", sec_men: "Men", sec_women: "Women", soon: "Coming soon", browse: "Browse", back_cats: "Back to categories", items: "items", from: "From", ask_wa: "Ask us on WhatsApp", hello_wa: "Hello {company}, I have a question.",
      v_front: "Front", v_side: "Side", v_back: "Back", legal: "Legal", legal_who: "Store owner", updated: "Last updated", terms: "Terms and conditions", returns: "Exchange and returns policy", privacy: "Privacy policy", agree_pre: "By sending the order you agree to the", anatomy: "Suit anatomy", parts: "The parts of the suit", pick_color: "Pick a colour", go_store: "Go to the store", pages: "Pages", left_n: "Only {n} left", size_out: "Sold out", coming: "Coming soon", see_all: "See the full collection", tap_point: "Tap a point", sizes_line: "Sizes", delivery_all: "Delivery to every governorate", shop: "Store", store: "Store", sale: "Sale", sale_only: "On sale", sold_out: "Sold out", price_req: "Price on request", slide_order: "Slide to order on WhatsApp", sort: "Sort", sort_def: "Featured", sort_low: "Price: low to high", sort_high: "Price: high to low", enter: "Enter", save_pct: "Save", chapter: "Chapter", open_door: "Open", under_light: "Under the light", view_all: "See the whole shelf", no_items: "Nothing in this category yet"
    },
    ckb: {
      home: "سەرەکی", men: "پیاوان", women: "ئافرەتان", contact: "پەیوەندی", menu: "لیست", close: "داخستن", lang: "زمان",
      bag: "سەبەتەی داواکاری", bag_empty: "سەبەتەکەت بەتاڵە", bag_empty_sub: "قاتێک لە پێشانگاکە هەڵبژێرە", add_bag: "زیادکردن بۆ سەبەتە", added: "زیادکرا بۆ سەبەتە",
      order_wa: "داواکردن لە واتسئاپ", order_now: "ئێستا داوا بکە", details: "وردەکاری", view: "بینین",
      size: "قەبارە", size_first: "سەرەتا قەبارە هەڵبژێرە", qty: "ژمارە", color: "ڕەنگ", other_colors: "ڕەنگەکانی تر", price: "نرخ", delivery: "گەیاندن", total: "کۆی گشتی", subtotal: "کۆی پارچەکان",
      pieces3: "سێ پارچە", remove: "سڕینەوە", your_name: "ناوی تەواو", your_phone: "ژمارەی تەلەفۆن", gov: "پارێزگا", choose_gov: "پارێزگا هەڵبژێرە", address: "ناوچە و نزیکترین شوێنی ناسراو", note: "تێبینی (ئارەزوومەندانە)",
      send_order: "ناردنی داواکاری لە واتسئاپ", cod: "پارەدان لە کاتی وەرگرتن", form_err: "تکایە خانە سوورەکان پڕ بکەرەوە", phone_err: "ژمارەیەکی عێراقی بنووسە وەک 07xxxxxxxxx",
      order_ready: "واتسئاپ بە نامەی داواکارییەکەت کرایەوە، لەوێ ناردن دابگرە", drag: "ڕابکێشە بۆ سوڕاندن", prev: "پێشوو", next: "دواتر",
      scroll: "خوار بڕۆ", d_material: "قوماش", d_care: "چاودێری", d_fit: "بڕین و قەبارە", d_origin: "سەرچاوە", watch: "سەیرکردن", sound: "دەنگ", follow: "فۆڵۆومان بکە", call: "پەیوەندی", map: "کردنەوەی نەخشە", location: "شوێنمان", phone: "تەلەفۆن", whatsapp: "واتسئاپ", hours: "کاتی کار",
      rights: "هەموو مافەکان پارێزراون", all: "هەموو", cat_all: "هەموو پۆلەکان", sec_men: "بەشی پیاوان", sec_women: "بەشی ئافرەتان", soon: "بەم زووانە", browse: "بگەڕێ", back_cats: "گەڕانەوە بۆ پۆلەکان", items: "پارچە", from: "لە", ask_wa: "لە واتسئاپ پرسیارمان لێبکە", hello_wa: "سڵاو {company}، پرسیارێکم هەیە.",
      v_front: "پێشەوە", v_side: "لاتەنیشت", v_back: "دواوە", legal: "یاسایی", legal_who: "خاوەنی فرۆشگا", updated: "دوایین نوێکردنەوە", terms: "مەرج و ڕێساکان", returns: "سیاسەتی گۆڕینەوە و گەڕاندنەوە", privacy: "سیاسەتی تایبەتمەندی", agree_pre: "بە ناردنی داواکارییەکە ڕازیت بە", phone: "تەلەفۆن", anatomy: "پێکهاتەی قات", parts: "بەشەکانی قات", pick_color: "ڕەنگ هەڵبژێرە", go_store: "بڕۆ بۆ فرۆشگا", pages: "پەڕەکان", left_n: "تەنها {n} ماوە", size_out: "نەماوە", coming: "بەم زووانە", see_all: "هەموو کۆکراوەکە ببینە", tap_point: "کرتە لە خاڵێک بکە", sizes_line: "قەبارەکان", delivery_all: "گەیاندن بۆ هەموو پارێزگاکان", shop: "فرۆشگا", store: "فرۆشگا", sale: "داشکاندن", sale_only: "داشکاندنەکان", sold_out: "نەماوە", price_req: "نرخ لە کاتی داواکردن", slide_order: "ڕابکێشە بۆ داواکردن لە واتسئاپ", sort: "ڕیزکردن", sort_def: "بنەڕەت", sort_low: "هەرزانترین", sort_high: "گرانترین", enter: "بچۆ ژوورەوە", save_pct: "پاشەکەوت", chapter: "بەش", open_door: "بکەرەوە", under_light: "لە ژێر ڕووناکی", view_all: "هەموو ڕەفەکە ببینە", no_items: "ئێستا هیچ پارچەیەک لەم بەشەدا نییە"
    }
  };
  M.GOVS = {
    ar: ["بغداد", "البصرة", "نينوى", "أربيل", "النجف", "كربلاء", "بابل", "الأنبار", "ديالى", "ذي قار", "القادسية", "المثنى", "ميسان", "واسط", "صلاح الدين", "كركوك", "السليمانية", "دهوك", "حلبجة"],
    en: ["Baghdad", "Basra", "Nineveh", "Erbil", "Najaf", "Karbala", "Babylon", "Anbar", "Diyala", "Dhi Qar", "Al-Qadisiyah", "Muthanna", "Maysan", "Wasit", "Salah al-Din", "Kirkuk", "Sulaymaniyah", "Duhok", "Halabja"],
    ckb: ["بەغدا", "بەسرە", "نەینەوا", "هەولێر", "نەجەف", "کەربەلا", "بابل", "ئەنبار", "دیالە", "زیقار", "قادسیە", "موسەننا", "مەیسان", "واست", "سەلاحەدین", "کەرکووک", "سلێمانی", "دهۆک", "هەڵەبجە"]
  };

  /* ---------- WhatsApp ---------- */
  M.waNumber = function () {
    let n = String(M.data.company.whatsapp || M.data.company.phone || "").replace(/\D/g, "");
    if (n.startsWith("00")) n = n.slice(2);
    if (n.startsWith("0")) n = "964" + n.slice(1);
    return n;
  };
  M.fill = (tpl, map) => String(tpl || "").replace(/\{(\w+)\}/g, (m, k) => (map[k] != null ? map[k] : ""));
  M.waLink = (text) => "https://api.whatsapp.com/send?phone=" + M.waNumber() + "&text=" + encodeURIComponent(text);
  M.pageUrl = (rel) => { try { return new URL(rel, location.href).href; } catch (e) { return rel; } };
  M.productText = function (p, size, qty) {
    const pr = M.price(p), sub = pr.now * qty, del = Number(M.data.shop.delivery) || 0;
    let tpl = M.L(M.data.whatsapp.template);
    if (!pr.show) tpl = tpl.split("\n").filter((ln) => !/\{(price|total)\}/.test(ln)).join("\n");
    return M.fill(tpl, {
      company: M.L(M.data.company.name), product: M.plain(M.L(p.name)), size: size, qty: qty,
      price: M.money(sub), delivery: M.money(del), total: M.money(sub + del),
      link: M.pageUrl("shop.html#p-" + p.id)
    });
  };
  M.openWa = function (text, info) {
    M.track("whatsapp", info);
    const a = document.createElement("a");
    a.href = M.waLink(text); a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  };

  /* ---------- bag (no payment: the bag becomes one WhatsApp message) ---------- */
  M.bag = {
    items() { return M.store.get("mm.bag", []).filter((x) => M.data.products.some((p) => p.id === x.id)); },
    save(v) { M.store.set("mm.bag", v); document.dispatchEvent(new Event("mm:bag")); },
    add(id, size, qty) { const v = this.items(); const f = v.find((x) => x.id === id && x.size === size); if (f) f.qty += qty; else v.push({ id, size, qty }); this.save(v); },
    remove(i) { const v = this.items(); v.splice(i, 1); this.save(v); },
    setQty(i, q) { const v = this.items(); if (v[i]) v[i].qty = Math.max(1, Math.min(20, q)); this.save(v); },
    count() { return this.items().reduce((a, x) => a + x.qty, 0); },
    sub() { return this.items().reduce((a, x) => { const p = M.data.products.find((q) => q.id === x.id); return a + (p ? M.price(p).now : 0) * x.qty; }, 0); },
    priced() { return this.items().every((x) => { const p = M.data.products.find((q) => q.id === x.id); return p && M.price(p).show; }); }
  };

  /* ---------- icons ---------- */
  const I = {
    bag: '<path d="M5.5 8h13l-1.2 12h-10.6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2.3-2.3l.8-1-1-2z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    pin: '<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', left: '<path d="M15 6l-6 6 6 6"/>', right: '<path d="M9 6l6 6-6 6"/>',
    play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', sound: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>', mute: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l4 6M21 9l-4 6"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 3 2.5 5 5.5 5"/>',
    truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    rotate: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>', tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>', grid: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/>', check: '<path d="M5 12l5 5 9-10"/>'
  };
  M.icon = (n, cls) => `<svg class="ic ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ""}</svg>`;
  M.src = (u) => (!u ? "" : /^(data:|https?:|blob:)/.test(u) ? u : location.pathname.includes("/admin/") ? "../" + u : u);
})();
