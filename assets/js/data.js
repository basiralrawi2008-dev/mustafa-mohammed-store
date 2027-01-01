/* Default content. Everything here can be edited from the control panel (admin/).
   Multilingual fields are { ar, en, ckb }. Put a word between *asterisks* to highlight it. */
window.MM_DEFAULT = {
  company: {
    name: { ar: "شركة مصطفى محمد للألبسة", en: "Mustafa Mohammed Company", ckb: "کۆمپانیای مستەفا محەمەد بۆ جل و بەرگ" },
    short: { ar: "مصطفى محمد", en: "Mustafa Mohammed", ckb: "مستەفا محەمەد" },
    tagline: { ar: "أناقة تبدأ من هنا", en: "Elegance begins here", ckb: "شیکی لێرەوە دەست پێدەکات" },
    logo: "assets/img/logo.jpg",
    phone: "+964 783 655 6325",
    whatsapp: "9647836556325",
    instagram: "https://www.instagram.com/mustafa_m917/",
    facebook: "https://www.facebook.com/profile.php?id=61597846215561",
    tiktok: "",
    address: { ar: "", en: "", ckb: "" },
    hours: { ar: "", en: "", ckb: "" },
    mapUrl: "https://maps.google.com/maps?q=32.0604362487793,44.31166076660156&z=17",
    lat: "32.0604362487793",
    lng: "44.31166076660156"
  },

  shop: {
    currency: { ar: "د.ع", en: "IQD", ckb: "د.ع" },
    delivery: 5000,
    deliveryNote: { ar: "لجميع محافظات العراق", en: "to every governorate in Iraq", ckb: "بۆ هەموو پارێزگاکانی عێراق" },
    sizes: [42, 44, 46, 48, 50, 52, 54, 56, 58, 60],
    womenSizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    /* discount on the whole store: products with their own sale price keep it */
    sale: { on: false, percent: 10, label: { ar: "تخفيضات", en: "Sale", ckb: "داشکاندن" } },
    title: { ar: "*المتجر*", en: "The *store*", ckb: "*فرۆشگا*" },
    sub: { ar: "كل القطع على رف واحد. اضغط على أي بدلة لتشوفها تحت الضوء وتطلبها على واتساب.", en: "Every piece on one shelf. Tap any suit to see it under the light and order on WhatsApp.", ckb: "هەموو پارچەکان لەسەر یەک ڕەف. کرتە لە هەر قاتێک بکە بۆ بینینی لە ژێر ڕووناکی و داواکردنی لە واتسئاپ." }
  },

  whatsapp: {
    template: {
      ar: "مرحباً {company} 👋\nأريد أطلب:\n• {product}\n• القياس: {size}\n• العدد: {qty}\n• السعر: {price}\n• التوصيل: {delivery}\n• المجموع: {total}\n{link}",
      en: "Hello {company} 👋\nI'd like to order:\n• {product}\n• Size: {size}\n• Quantity: {qty}\n• Price: {price}\n• Delivery: {delivery}\n• Total: {total}\n{link}",
      ckb: "سڵاو {company} 👋\nدەمەوێت داوا بکەم:\n• {product}\n• قەبارە: {size}\n• ژمارە: {qty}\n• نرخ: {price}\n• گەیاندن: {delivery}\n• کۆی گشتی: {total}\n{link}"
    },
    cartIntro: { ar: "طلب جديد من موقع {company} 🛍️", en: "New order from the {company} website 🛍️", ckb: "داواکارییەکی نوێ لە ماڵپەڕی {company} 🛍️" },
    track: true
  },

  look: {
    defaultLang: "ar",
    introText: { ar: "للألبسة", en: "Company", ckb: "جل و بەرگ" },
    showPrices: true,
    theme: "midnight"
  },

  /* every animation can be switched off from the panel (Animations) */
  motion: {
    intro: true, heroZoom: true, heroBody: true, heroText: true, heroAuto: true, railSwing: true, reveal: true,
    story: true, storyGrade: true, storyLength: 110,
    ring: true, ringSpin: true, ringDrift: true,
    doors: true, shelfGlow: true, spotlight: true, slideOrder: true, stack: true, statement: true
  },

  home: {
    order: ["cats", "carousel", "rail", "statement", "story", "shelf", "steps", "cta", "contact", "doors"],
    cats: {
      title: { ar: "تسوّق *حسب الفئة*", en: "Shop *by category*", ckb: "بازاڕ *بەپێی پۆل*" },
      sub: { ar: "اختار القسم والفئة، وتوصل للمنتجات رأساً.", en: "Pick a section and a category and go straight to the pieces.", ckb: "بەش و پۆل هەڵبژێرە و ڕاستەوخۆ بگە بە بەرهەمەکان." },
      btn: { ar: "اذهب إلى المتجر", en: "Go to the store", ckb: "بڕۆ بۆ فرۆشگا" }
    },
    sections: { cats: true, statement: true, story: true, carousel: true, rail: true, doors: false, shelf: true, steps: true, cta: true, contact: true },
    /* cinematic hero slider: each slide = background photo + cut-out model + its own texts and buttons */
    hero: {
      interval: 7,
      slides: [
        { image: "assets/img/cut-black.webp", bg: "assets/img/hero-black.jpg",
          eyebrow: { ar: "مجموعة شتاء 2027", en: "Winter 2027 Collection", ckb: "کۆکراوەی زستانی ٢٠٢٧" },
          title: { ar: "قوة أناقتك\n*معك*", en: "The power of\n*your style*", ckb: "هێزی شێوازت\n*لەگەڵتە*" },
          text: { ar: "بدلات ثلاث قطع بتفصيل مضبوط وقماش فاخر، بسعر 49 ألف دينار، مع توصيل لكل محافظات العراق.", en: "Three-piece suits, precisely tailored in fine fabric, for 49,000 IQD, delivered to every governorate in Iraq.", ckb: "قاتی سێ پارچە بە دوورینی ورد و قوماشی نایاب، بە ٤٩ هەزار دینار، لەگەڵ گەیاندن بۆ هەموو پارێزگاکانی عێراق." },
          btn: { ar: "اكتشف التشكيلة", en: "Discover the collection", ckb: "کۆکراوەکە بدۆزەرەوە" }, link: "shop.html",
          btn2: { ar: "تشريح البدلة", en: "Anatomy of a suit", ckb: "پێکهاتەی قات" }, link2: "#story" },
        { image: "assets/img/cut-navy.webp", bg: "assets/img/hero-navy.jpg",
          eyebrow: { ar: "الكحلي الكلاسيكي", en: "Classic navy", ckb: "شینی تاریکی کلاسیک" },
          title: { ar: "تفصيل يليق\n*بحضورك*", en: "Tailoring worthy\nof *your presence*", ckb: "دوورینێک شایەنی\n*ئامادەبوونتە*" },
          text: { ar: "جاكيت وصدرية وبنطلون من نفس القماش، بقياسات من 42 إلى 60.", en: "Jacket, waistcoat and trousers from one fabric, in sizes 42 to 60.", ckb: "چاکەت و جلێت و پانتۆڵ لە یەک قوماش، بە قەبارەی ٤٢ تا ٦٠." },
          btn: { ar: "اكتشف التشكيلة", en: "Discover the collection", ckb: "کۆکراوەکە بدۆزەرەوە" }, link: "shop.html",
          btn2: { ar: "اطلب على واتساب", en: "Order on WhatsApp", ckb: "لە واتسئاپ داوا بکە" }, link2: "wa" },
        { image: "assets/img/cut-royal.webp", bg: "assets/img/hero-charcoal.jpg",
          eyebrow: { ar: "جديد: الأزرق الملكي", en: "New: royal blue", ckb: "نوێ: شینی شاهانە" },
          title: { ar: "حضور\n*لا يُنسى*", en: "A presence\n*never forgotten*", ckb: "ئامادەبوونێکی\n*لەبیرنەکراو*" },
          text: { ar: "لون جريء للأعراس والحفلات، بنفس السعر ونفس الجودة.", en: "A bold colour for weddings and parties, at the same price and quality.", ckb: "ڕەنگێکی بوێر بۆ شایی و ئاهەنگ، بە هەمان نرخ و کوالیتی." },
          btn: { ar: "شوف البدلة", en: "See the suit", ckb: "قاتەکە ببینە" }, link: "shop.html#p-royal",
          btn2: { ar: "تشريح البدلة", en: "Anatomy of a suit", ckb: "پێکهاتەی قات" }, link2: "#story" }
      ]
    },
    statement: { ar: "البدلة الجيدة لا تُلبس فقط، *تُعاش*.", en: "A good suit isn't just worn, *it is lived in*.", ckb: "قاتی باش تەنها لەبەر ناکرێت، *ژیانی لەگەڵ دەکرێت*." },
    figures: [
      { value: "49,000", label: { ar: "دينار سعر البدلة الكاملة", en: "IQD for the full suit", ckb: "دینار نرخی قاتی تەواو" } },
      { value: "5,000", label: { ar: "دينار توصيل لكل المحافظات", en: "IQD delivery, any governorate", ckb: "دینار گەیاندن بۆ هەموو پارێزگاکان" } },
      { value: "42–60", label: { ar: "قياسات متوفرة", en: "sizes available", ckb: "قەبارەی بەردەست" } },
      { value: "3", label: { ar: "قطع: جاكيت، صدرية، بنطلون", en: "pieces: jacket, waistcoat, trousers", ckb: "پارچە: چاکەت، جلێت، پانتۆڵ" } }
    ],
    /* scroll story: the camera moves over the photo, one chapter per screen.
       type: title | zoom | lineup (all product colours) | end.  x / y in % of the photo, zoom = 1 shows the whole photo. */
    story: {
      image: "assets/img/story-navy.jpg",
      chapters: [
        { type: "title", x: 50, y: 50, zoom: 1, tone: 1, eyebrow: { ar: "مصطفى محمد للألبسة", en: "Mustafa Mohammed Company", ckb: "مستەفا محەمەد" }, title: { ar: "تشريح\n*البدلة*", en: "The anatomy\n*of a suit*", ckb: "پێکهاتەی\n*قات*" }, text: { ar: "مرّر ببطء، وخلّينا نفصّلها قطعة قطعة.", en: "Scroll slowly and we'll take it apart, piece by piece.", ckb: "هێواش بڕۆ خوارەوە، پارچە پارچە دەیکەینەوە." }, spec: { ar: "", en: "", ckb: "" } },
        { type: "zoom", x: 51, y: 27, zoom: 2.4, tone: 1, eyebrow: { ar: "01 · الأساس", en: "01 · The foundation", ckb: "٠١ · بنەڕەت" }, title: { ar: "ياقة وربطة\n*بثبات*", en: "Collar and tie,\n*held firm*", ckb: "یەخە و بۆینباخ\n*بە جێگیری*" }, text: { ar: "قميص أبيض نظيف وربطة بنقشة هادئة، الأساس اللي تنبني عليه الإطلالة كلها.", en: "A crisp white shirt and a quietly patterned tie, the base the whole look is built on.", ckb: "کراسێکی سپی پاک و بۆینباخێکی نەخشی هێمن، بنەڕەتی هەموو شێوەکە." }, spec: { ar: "قميص · ربطة", en: "Shirt · Tie", ckb: "کراس · بۆینباخ" } },
        { type: "zoom", x: 53, y: 40, zoom: 2.1, tone: 1, eyebrow: { ar: "02 · الصدرية", en: "02 · The waistcoat", ckb: "٠٢ · جلێت" }, title: { ar: "هيكل\n*محكم*", en: "Structure,\n*held close*", ckb: "پێکهاتەیەکی\n*توند*" }, text: { ar: "صدرية من نفس القماش بخمسة أزرار، ترسم الخصر وتعطي البدلة هيبتها.", en: "A matching five-button waistcoat that shapes the waist and gives the suit its presence.", ckb: "جلێتێکی پێنج دوگمە لە هەمان قوماش، کەمەر دیاری دەکات و شکۆ دەداتە قاتەکە." }, spec: { ar: "خمسة أزرار · نفس القماش", en: "Five buttons · Same cloth", ckb: "پێنج دوگمە · هەمان قوماش" } },
        { type: "zoom", x: 57.5, y: 31, zoom: 2.8, tone: 1, eyebrow: { ar: "03 · اللمسة", en: "03 · The touch", ckb: "٠٣ · دەستلێدان" }, title: { ar: "منديل\n*الجيب*", en: "The pocket\n*square*", ckb: "دەسماڵی\n*گیرفان*" }, text: { ar: "تفصيل صغير يعرفه أصحاب الذوق، يكمّل الإطلالة الرسمية.", en: "A small detail people of taste recognise, completing the formal look.", ckb: "وردەکارییەکی بچووک کە خاوەن سەلیقە دەیناسن." }, spec: { ar: "", en: "", ckb: "" } },
        { type: "zoom", x: 50, y: 44.5, zoom: 2.6, tone: 1, eyebrow: { ar: "04 · التفصيل", en: "04 · The detail", ckb: "٠٤ · وردەکاری" }, title: { ar: "الكمّ\n*والأزرار*", en: "Cuff and\n*buttons*", ckb: "قۆڵ و\n*دوگمە*" }, text: { ar: "طول كم مضبوط يبيّن طرف القميص، وأزرار متقنة على الجاكيت.", en: "A sleeve length that shows just enough shirt cuff, and neatly finished jacket buttons.", ckb: "درێژی قۆڵێکی ڕێک کە کەمێک لە کراسەکە دەردەخات، و دوگمەی ڕێکوپێک." }, spec: { ar: "", en: "", ckb: "" } },
        { type: "zoom", x: 50, y: 53, zoom: 1.05, tone: 0, eyebrow: { ar: "05 · الرجل", en: "05 · The man", ckb: "٠٥ · پیاوەکە" }, title: { ar: "الإطلالة\n*الكاملة*", en: "The complete\n*silhouette*", ckb: "شێوەی\n*تەواو*" }, text: { ar: "جاكيت وصدرية وبنطلون بكسرة مستقيمة، كلها بـ 49 ألف دينار.", en: "Jacket, waistcoat and sharply pressed trousers, all for 49,000 IQD.", ckb: "چاکەت و جلێت و پانتۆڵی ئوتوکراو، هەمووی بە ٤٩ هەزار دینار." }, spec: { ar: "قياسات 42 إلى 60", en: "Sizes 42 to 60", ckb: "قەبارە ٤٢ تا ٦٠" } },
        { type: "lineup", x: 50, y: 50, zoom: 1, tone: 0, eyebrow: { ar: "06 · الألوان", en: "06 · The colours", ckb: "٠٦ · ڕەنگەکان" }, title: { ar: "لغة\n*الألوان*", en: "A language\n*of colour*", ckb: "زمانی\n*ڕەنگەکان*" }, text: { ar: "نفس القصة بستة ألوان. اختار اللي يشبهك.", en: "The same cut in six colours. Choose the one that is you.", ckb: "هەمان بڕین بە شەش ڕەنگ. ئەوەی لە تۆ دەچێت هەڵبژێرە." }, spec: { ar: "", en: "", ckb: "" } },
        { type: "end", x: 50, y: 50, zoom: 1.2, tone: 1, eyebrow: { ar: "شركة مصطفى محمد", en: "Mustafa Mohammed Company", ckb: "کۆمپانیای مستەفا محەمەد" }, title: { ar: "أناقة لمن\n*يعرف قيمتها*", en: "Tailoring\n*for the few*", ckb: "شیکی بۆ ئەوانەی\n*بەهاکەی دەزانن*" }, text: { ar: "", en: "", ckb: "" }, spec: { ar: "", en: "", ckb: "" } }
      ]
    },
    /* 360°: one cut-out suit turning under a moving light. product.back = optional photo of the back */
    carousel: {
      speed: 14,
      title: { ar: "التشكيلة *بزاوية 360°*", en: "The collection *in 360°*", ckb: "کۆکراوەکە *بە ٣٦٠ پلە*" },
      sub: { ar: "اسحب لتدوير المعرض، واضغط على البدلة لتشوفها تحت الضوء.", en: "Drag to turn the showroom, then tap a suit to see it under the light.", ckb: "ڕابکێشە بۆ سوڕاندن، پاشان کرتە لە قاتێک بکە." }
    },
    /* clothes rail (reel DhYKknYAgDw): suits on a rail, the chosen one comes forward with a hanging tag */
    rail: {
      title: { ar: "على *الراك*", en: "On *the rail*", ckb: "لەسەر *ڕاکەکە*" },
      sub: { ar: "اختار بدلة من الراك، واسحب البطاقة حتى تشوف تفاصيلها.", en: "Pick a suit from the rail, then pull its tag to read the details.", ckb: "قاتێک لە ڕاکەکە هەڵبژێرە، پاشان کارتەکەی ڕابکێشە بۆ وردەکارییەکان." },
      marquee: { ar: "تفصيل ثلاث قطع · توصيل لكل العراق · الدفع عند الاستلام · قياسات 42–60", en: "Three-piece tailoring · Delivery across Iraq · Cash on delivery · Sizes 42–60", ckb: "دوورینی سێ پارچە · گەیاندن بۆ هەموو عێراق · پارەدان لە کاتی وەرگرتن · قەبارە ٤٢–٦٠" }
    },
    doors: {
      title: { ar: "الأناقة *خلف الأبواب*", en: "Elegance happens *behind the doors*", ckb: "شیکی *لە پشت دەرگاکانە*" },
      sub: { ar: "اختار باب وادخل.", en: "Pick a door and step in.", ckb: "دەرگایەک هەڵبژێرە و بچۆ ژوورەوە." },
      items: [
        { label: { ar: "رجالي", en: "Men", ckb: "پیاوان" }, color: "#1d3c8f", image: "assets/img/card-navy.jpg", link: "men.html" },
        { label: { ar: "نسائي", en: "Women", ckb: "ئافرەتان" }, color: "#6b2532", image: "", link: "women.html" },
        { label: { ar: "المتجر", en: "Store", ckb: "فرۆشگا" }, color: "#24493a", image: "assets/img/store-rack.jpg", link: "shop.html" },
        { label: { ar: "تواصل", en: "Contact", ckb: "پەیوەندی" }, color: "#b0742f", image: "assets/img/store-detail.jpg", link: "index.html#contact" }
      ]
    },
    shelf: {
      title: { ar: "على *الرف*", en: "On *the shelf*", ckb: "لەسەر *ڕەفەکە*" },
      sub: { ar: "اضغط على أي بدلة لتشوفها تحت الضوء.", en: "Tap any suit to see it under the light.", ckb: "کرتە لە هەر قاتێک بکە بۆ بینینی لە ژێر ڕووناکی." }
    },
    steps: {
      title: { ar: "الطلب *بثلاث خطوات*", en: "Order *in three steps*", ckb: "داواکردن *بە سێ هەنگاو*" },
      items: [
        { image: "assets/img/card-charcoal.jpg", title: { ar: "اختار البدلة والقياس", en: "Pick your suit and size", ckb: "قات و قەبارەکەت هەڵبژێرە" }, text: { ar: "من المتجر أو صفحة الرجالي والنسائي.", en: "From the store or the men's and women's pages.", ckb: "لە فرۆشگا یان پەڕەی پیاوان و ئافرەتان." } },
        { image: "assets/img/store-detail.jpg", title: { ar: "اطلب عبر واتساب", en: "Order on WhatsApp", ckb: "لە واتسئاپ داوا بکە" }, text: { ar: "طلبك يوصل لفريق الطلبات مباشرة ويتأكد وياك.", en: "Your order goes straight to our order team, who confirm it with you.", ckb: "داواکارییەکەت ڕاستەوخۆ دەگاتە تیمی داواکاری و لەگەڵت پشتڕاستی دەکەنەوە." } },
        { image: "assets/img/card-royal.jpg", title: { ar: "استلم وادفع عند الباب", en: "Receive and pay at the door", ckb: "وەریبگرە و لە بەردەم دەرگا پارە بدە" }, text: { ar: "التوصيل 5,000 دينار لكل المحافظات، والدفع نقداً عند الاستلام.", en: "Delivery is 5,000 IQD to any governorate, and you pay cash on delivery.", ckb: "گەیاندن ٥,٠٠٠ دینارە بۆ هەموو پارێزگاکان، و پارە لە کاتی وەرگرتن دەدەیت." } }
      ]
    },
    cta: {
      image: "assets/img/hero-navy.jpg",
      title: { ar: "بدلتك القادمة *بانتظارك*", en: "Your next suit *is waiting*", ckb: "قاتی داهاتووت *چاوەڕێتە*" },
      text: { ar: "راسلنا الآن ونساعدك تختار اللون والقياس المناسب.", en: "Message us now and we'll help you choose the right colour and size.", ckb: "ئێستا نامەمان بۆ بنێرە و یارمەتیت دەدەین ڕەنگ و قەبارەی گونجاو هەڵبژێریت." }
    }
  },

  pages: {
    men: {
      banner: "assets/img/suit-royal.jpg",
      title: { ar: "الأزياء *الرجالية*", en: "Men's *collection*", ckb: "جلی *پیاوان*" },
      sub: { ar: "بدلات ثلاث قطع بقياسات من 42 إلى 60.", en: "Three-piece suits in sizes 42 to 60.", ckb: "قاتی سێ پارچە بە قەبارەی ٤٢ تا ٦٠." },
      on: true
    },
    women: {
      banner: "",
      title: { ar: "الأزياء *النسائية*", en: "Women's *collection*", ckb: "جلی *ئافرەتان*" },
      sub: { ar: "قطع مختارة للمرأة الأنيقة.", en: "Selected pieces for the elegant woman.", ckb: "پارچەی هەڵبژێردراو بۆ ئافرەتی شیک." },
      empty: { ar: "التشكيلة النسائية في الطريق. تابعونا أو راسلونا على واتساب لتعرفوا أول بأول.", en: "The women's collection is on its way. Follow us or message us on WhatsApp to hear first.", ckb: "کۆکراوەی ئافرەتان لە ڕێگادایە. فۆڵۆومان بکەن یان لە واتسئاپ نامەمان بۆ بنێرن." },
      on: true
    }
  },

  /* store categories: each sits in the men or women section of the store */
  categories: [
    { id: "suits", gender: "men", on: true, cover: "assets/img/shop-navy.jpg",
      name: { ar: "قوط ثلاث قطع", en: "Three-piece suits", ckb: "قاتی سێ پارچە" },
      sub: { ar: "جاكيت وصدرية وبنطلون من نفس القماش", en: "Jacket, waistcoat and trousers in one fabric", ckb: "چاکێت و سوخمە و پانتۆڵ لە یەک قوماش" } },
    { id: "dresses", gender: "women", on: true, cover: "",
      name: { ar: "فساتين", en: "Dresses", ckb: "کراس" },
      sub: { ar: "قريباً", en: "Coming soon", ckb: "بەم زووانە" } }
  ],

  /* price: the normal price. salePrice: the price after discount (0 = no discount).
     price 0 or hidePrice = no price shown ("price on request"). soldOut = cannot be ordered. */
  products: [
    { id: "navy", cat: "men", group: "suits", on: true, featured: true, price: 49000, salePrice: 0, hidePrice: false, soldOut: false, color: "#1f2a48",
      name: { ar: "بدلة كحلي ثلاث قطع", en: "Navy three-piece suit", ckb: "قاتی سێ پارچەی شینی تاریک" },
      desc: { ar: "اللون الكلاسيكي اللي يصلح لكل مناسبة: الدوام، العرس، والسهرة. جاكيت وصدرية وبنطلون من نفس القماش.", en: "The classic colour for every occasion: work, weddings and evenings. Jacket, waistcoat and trousers in one fabric.", ckb: "ڕەنگی کلاسیکی بۆ هەموو بۆنەیەک: کار، شایی و ئێوارە. چاکەت و جلێت و پانتۆڵ لە یەک قوماش." },
      badge: { ar: "الأكثر طلباً", en: "Best seller", ckb: "داواکراوترین" },
      images: ["assets/img/shop-navy.jpg", "assets/img/card-navy.jpg"], cut: "assets/img/ghost-navy.webp", back: "assets/img/ghost-back-navy.webp",
      details: {
        material: { ar: "قماش بدلات فاخر بملمس ناعم، جاكيت وصدرية وبنطلون من نفس القماش.", en: "Fine suiting fabric with a soft hand; jacket, waistcoat and trousers from one cloth.", ckb: "قوماشی قاتی نایاب بە هەستێکی نەرم؛ چاکەت و جلێت و پانتۆڵ لە یەک قوماش." },
        care: { ar: "تنظيف جاف أو غسل خفيف، وكيّ على حرارة متوسطة.", en: "Dry clean or gentle wash; iron on medium heat.", ckb: "پاککردنەوەی وشک یان شۆردنی سووک؛ ئوتوو بە گەرمی مامناوەند." },
        fit: { ar: "قصّة مضبوطة على الجسم، القياسات من 42 إلى 60.", en: "A tailored fit, sizes 42 to 60.", ckb: "بڕینی ڕێک لەسەر جەستە، قەبارە ٤٢ تا ٦٠." },
        origin: { ar: "شركة مصطفى محمد للألبسة، العراق.", en: "Mustafa Mohammed Company, Iraq.", ckb: "کۆمپانیای مستەفا محەمەد بۆ جل و بەرگ، عێراق." }
      } },
    { id: "black", cat: "men", group: "suits", on: true, featured: true, price: 49000, salePrice: 0, hidePrice: false, soldOut: false, color: "#141414",
      name: { ar: "بدلة سوداء ثلاث قطع", en: "Black three-piece suit", ckb: "قاتی سێ پارچەی ڕەش" },
      desc: { ar: "الأناقة الرسمية الكاملة، اختيار العرسان والمناسبات الكبيرة.", en: "Complete formal elegance, the choice for grooms and big occasions.", ckb: "شیکی فەرمی تەواو، هەڵبژاردەی زاوا و بۆنە گەورەکان." },
      badge: { ar: "", en: "", ckb: "" },
      images: ["assets/img/shop-black.jpg", "assets/img/card-black.jpg"], cut: "assets/img/ghost-black.webp", back: "assets/img/ghost-back-black.webp",
      details: {
        material: { ar: "قماش بدلات فاخر بملمس ناعم، جاكيت وصدرية وبنطلون من نفس القماش.", en: "Fine suiting fabric with a soft hand; jacket, waistcoat and trousers from one cloth.", ckb: "قوماشی قاتی نایاب بە هەستێکی نەرم؛ چاکەت و جلێت و پانتۆڵ لە یەک قوماش." },
        care: { ar: "تنظيف جاف أو غسل خفيف، وكيّ على حرارة متوسطة.", en: "Dry clean or gentle wash; iron on medium heat.", ckb: "پاککردنەوەی وشک یان شۆردنی سووک؛ ئوتوو بە گەرمی مامناوەند." },
        fit: { ar: "قصّة مضبوطة على الجسم، القياسات من 42 إلى 60.", en: "A tailored fit, sizes 42 to 60.", ckb: "بڕینی ڕێک لەسەر جەستە، قەبارە ٤٢ تا ٦٠." },
        origin: { ar: "شركة مصطفى محمد للألبسة، العراق.", en: "Mustafa Mohammed Company, Iraq.", ckb: "کۆمپانیای مستەفا محەمەد بۆ جل و بەرگ، عێراق." }
      } },
    { id: "charcoal", cat: "men", group: "suits", on: true, featured: true, price: 49000, salePrice: 0, hidePrice: false, soldOut: false, color: "#3b3d42",
      name: { ar: "بدلة فحمي ثلاث قطع", en: "Charcoal three-piece suit", ckb: "قاتی سێ پارچەی خۆڵەمێشی تاریک" },
      desc: { ar: "رمادي غامق راقي، أهدأ من الأسود وأفخم للدوام اليومي.", en: "A refined dark grey, softer than black and smarter for everyday work.", ckb: "خۆڵەمێشییەکی تاریکی ڕێکوپێک، نەرمتر لە ڕەش و شیکتر بۆ کاری ڕۆژانە." },
      badge: { ar: "", en: "", ckb: "" },
      images: ["assets/img/shop-charcoal.jpg"], cut: "assets/img/ghost-charcoal.webp", back: "assets/img/ghost-back-charcoal.webp",
      details: {
        material: { ar: "قماش بدلات فاخر بملمس ناعم، جاكيت وصدرية وبنطلون من نفس القماش.", en: "Fine suiting fabric with a soft hand; jacket, waistcoat and trousers from one cloth.", ckb: "قوماشی قاتی نایاب بە هەستێکی نەرم؛ چاکەت و جلێت و پانتۆڵ لە یەک قوماش." },
        care: { ar: "تنظيف جاف أو غسل خفيف، وكيّ على حرارة متوسطة.", en: "Dry clean or gentle wash; iron on medium heat.", ckb: "پاککردنەوەی وشک یان شۆردنی سووک؛ ئوتوو بە گەرمی مامناوەند." },
        fit: { ar: "قصّة مضبوطة على الجسم، القياسات من 42 إلى 60.", en: "A tailored fit, sizes 42 to 60.", ckb: "بڕینی ڕێک لەسەر جەستە، قەبارە ٤٢ تا ٦٠." },
        origin: { ar: "شركة مصطفى محمد للألبسة، العراق.", en: "Mustafa Mohammed Company, Iraq.", ckb: "کۆمپانیای مستەفا محەمەد بۆ جل و بەرگ، عێراق." }
      } },
    { id: "royal", cat: "men", group: "suits", on: true, featured: true, price: 49000, salePrice: 0, hidePrice: false, soldOut: false, color: "#1f3fb0",
      name: { ar: "بدلة أزرق ملكي ثلاث قطع", en: "Royal blue three-piece suit", ckb: "قاتی سێ پارچەی شینی شاهانە" },
      desc: { ar: "لون جريء ولافت للي يحب يتميز بالحفلات والأعراس.", en: "A bold, eye-catching colour for those who like to stand out at parties and weddings.", ckb: "ڕەنگێکی بوێر و سەرنجڕاکێش بۆ ئەوانەی حەز دەکەن لە ئاهەنگ و شاییەکان جیاواز بن." },
      badge: { ar: "جديد", en: "New", ckb: "نوێ" },
      images: ["assets/img/shop-royal.jpg"], cut: "assets/img/ghost-royal.webp", back: "assets/img/ghost-back-royal.webp",
      details: {
        material: { ar: "قماش بدلات فاخر بملمس ناعم، جاكيت وصدرية وبنطلون من نفس القماش.", en: "Fine suiting fabric with a soft hand; jacket, waistcoat and trousers from one cloth.", ckb: "قوماشی قاتی نایاب بە هەستێکی نەرم؛ چاکەت و جلێت و پانتۆڵ لە یەک قوماش." },
        care: { ar: "تنظيف جاف أو غسل خفيف، وكيّ على حرارة متوسطة.", en: "Dry clean or gentle wash; iron on medium heat.", ckb: "پاککردنەوەی وشک یان شۆردنی سووک؛ ئوتوو بە گەرمی مامناوەند." },
        fit: { ar: "قصّة مضبوطة على الجسم، القياسات من 42 إلى 60.", en: "A tailored fit, sizes 42 to 60.", ckb: "بڕینی ڕێک لەسەر جەستە، قەبارە ٤٢ تا ٦٠." },
        origin: { ar: "شركة مصطفى محمد للألبسة، العراق.", en: "Mustafa Mohammed Company, Iraq.", ckb: "کۆمپانیای مستەفا محەمەد بۆ جل و بەرگ، عێراق." }
      } },
    { id: "beige", cat: "men", group: "suits", on: true, featured: true, price: 49000, salePrice: 0, hidePrice: false, soldOut: false, color: "#d9c9ad",
      name: { ar: "بدلة بيج ثلاث قطع", en: "Beige three-piece suit", ckb: "قاتی سێ پارچەی بێژ" },
      desc: { ar: "خفيفة ومشرقة، مثالية للمناسبات النهارية والصيف.", en: "Light and bright, ideal for daytime occasions and summer.", ckb: "سووک و گەش، گونجاو بۆ بۆنەکانی ڕۆژ و هاوین." },
      badge: { ar: "", en: "", ckb: "" },
      images: ["assets/img/shop-beige.jpg"], cut: "assets/img/ghost-beige.webp", back: "assets/img/ghost-back-beige.webp",
      details: {
        material: { ar: "قماش بدلات فاخر بملمس ناعم، جاكيت وصدرية وبنطلون من نفس القماش.", en: "Fine suiting fabric with a soft hand; jacket, waistcoat and trousers from one cloth.", ckb: "قوماشی قاتی نایاب بە هەستێکی نەرم؛ چاکەت و جلێت و پانتۆڵ لە یەک قوماش." },
        care: { ar: "تنظيف جاف أو غسل خفيف، وكيّ على حرارة متوسطة.", en: "Dry clean or gentle wash; iron on medium heat.", ckb: "پاککردنەوەی وشک یان شۆردنی سووک؛ ئوتوو بە گەرمی مامناوەند." },
        fit: { ar: "قصّة مضبوطة على الجسم، القياسات من 42 إلى 60.", en: "A tailored fit, sizes 42 to 60.", ckb: "بڕینی ڕێک لەسەر جەستە، قەبارە ٤٢ تا ٦٠." },
        origin: { ar: "شركة مصطفى محمد للألبسة، العراق.", en: "Mustafa Mohammed Company, Iraq.", ckb: "کۆمپانیای مستەفا محەمەد بۆ جل و بەرگ، عێراق." }
      } },
    { id: "ivory", cat: "men", group: "suits", on: true, featured: true, price: 49000, salePrice: 0, hidePrice: false, soldOut: false, color: "#cfd0c8",
      name: { ar: "بدلة عاجي فاتح ثلاث قطع", en: "Light ivory three-piece suit", ckb: "قاتی سێ پارچەی عاجی کاڵ" },
      desc: { ar: "رمادي فاتح مائل للعاجي، إطلالة هادئة وفخمة للمناسبات الصيفية.", en: "A pale grey leaning to ivory, a calm and luxurious look for summer occasions.", ckb: "خۆڵەمێشییەکی کاڵ بەرەو عاجی، شێوەیەکی هێمن و نایاب بۆ بۆنەکانی هاوین." },
      badge: { ar: "", en: "", ckb: "" },
      images: ["assets/img/shop-ivory.jpg"], cut: "assets/img/ghost-ivory.webp", back: "assets/img/ghost-back-ivory.webp",
      details: {
        material: { ar: "قماش بدلات فاخر بملمس ناعم، جاكيت وصدرية وبنطلون من نفس القماش.", en: "Fine suiting fabric with a soft hand; jacket, waistcoat and trousers from one cloth.", ckb: "قوماشی قاتی نایاب بە هەستێکی نەرم؛ چاکەت و جلێت و پانتۆڵ لە یەک قوماش." },
        care: { ar: "تنظيف جاف أو غسل خفيف، وكيّ على حرارة متوسطة.", en: "Dry clean or gentle wash; iron on medium heat.", ckb: "پاککردنەوەی وشک یان شۆردنی سووک؛ ئوتوو بە گەرمی مامناوەند." },
        fit: { ar: "قصّة مضبوطة على الجسم، القياسات من 42 إلى 60.", en: "A tailored fit, sizes 42 to 60.", ckb: "بڕینی ڕێک لەسەر جەستە، قەبارە ٤٢ تا ٦٠." },
        origin: { ar: "شركة مصطفى محمد للألبسة، العراق.", en: "Mustafa Mohammed Company, Iraq.", ckb: "کۆمپانیای مستەفا محەمەد بۆ جل و بەرگ، عێراق." }
      } }
  ],

  ui: { ar: {}, en: {}, ckb: {} },

  translate: { provider: "google", libreUrl: "", libreKey: "", auto: true,
    glossary: [{ ar: "مصطفى محمد", en: "Mustafa Mohammed", ckb: "مستەفا محەمەد" }] }
};
