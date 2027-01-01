/* Control panel v3 — Arabic / English interface. Store & prices, animations, scroll-story editor.
   With the server (node server.js or api.php on cPanel) content is saved to data/content.json; without it, in this browser (preview). */
(function () {
  const M = window.MM, esc = M.esc, LANGS = ["ar", "en", "ckb"], LN = { ar: "عربي", en: "EN", ckb: "کوردی" };

  /* ---------------- interface words [ar, en] ---------------- */
  const A = {
    panel: ["لوحة التحكم", "Control panel"], login: ["تسجيل الدخول", "Sign in"], password: ["كلمة المرور", "Password"], wrong_pw: ["كلمة المرور غير صحيحة", "Wrong password"],
    login_t: ["أدِر موقعك بثلاث لغات من مكان واحد", "Run your site in three languages from one place"], login_p: ["المنتجات والأسعار والتخفيضات، النصوص، الصور، الحركات، وواتساب، مع ترجمة تلقائية للعربية والإنجليزية والكردية.", "Products, prices and discounts, texts, photos, animations and WhatsApp, with automatic translation between Arabic, English and Kurdish."],
    demo_hint: ["وضع المعاينة (بدون خادم): كلمة المرور admin. التغييرات تُحفظ في هذا المتصفح فقط.", "Preview mode (no server): password is admin. Changes stay in this browser only."],
    dashboard: ["الرئيسية", "Dashboard"], products: ["المنتجات", "Products"], home: ["الصفحة الرئيسية", "Home page"], pages: ["صفحة الرجالي والنسائي", "Men & women pages"], company: ["بيانات الشركة", "Company details"],
    orders: ["الطلبات وواتساب", "Orders & WhatsApp"], log: ["سجل النقرات", "Click log"], ui: ["نصوص الواجهة", "Interface texts"], look: ["المظهر", "Appearance"], translate: ["الترجمة", "Translation"], backup: ["النسخ الاحتياطي", "Backup"], account: ["الحساب", "Account"],
    g_main: ["عام", "General"], g_site: ["الموقع", "Website"], g_sys: ["النظام", "System"],
    save_tr: ["ترجمة وحفظ", "Translate & save"], save_only: ["حفظ فقط", "Save only"], saved: ["تم الحفظ", "Saved"], unsaved: ["تغييرات غير محفوظة", "Unsaved changes"], view_site: ["عرض الموقع", "View site"], logout: ["خروج", "Sign out"],
    translating: ["جارٍ الترجمة…", "Translating…"], tr_btn: ["ترجمة", "Translate"], tr_done: ["تمت الترجمة", "Translated"], tr_fail: ["تعذّر الوصول لخدمة الترجمة", "Could not reach the translation service"],
    tr_help: ["اكتب بأي لغة من الثلاث. «ترجمة وحفظ» يترجم كل نص غيّرته إلى اللغتين الأخريين ثم يحفظ.", "Write in any of the three languages. “Translate & save” translates every text you changed into the other two, then saves."],
    add: ["إضافة", "Add"], edit: ["تعديل", "Edit"], del: ["حذف", "Delete"], dup: ["نسخ", "Duplicate"], up: ["للأعلى", "Up"], down: ["للأسفل", "Down"], done: ["تم", "Done"], cancel: ["إلغاء", "Cancel"], ok: ["موافق", "OK"], confirm_del: ["هل تريد الحذف؟", "Delete this?"],
    men: ["رجالي", "Men"], women: ["نسائي", "Women"], all: ["الكل", "All"], visible: ["ظاهر", "Visible"], hidden: ["مخفي", "Hidden"], in_ring: ["في المعرض 360°", "In 360° showroom"],
    new_product: ["منتج جديد", "New product"], name: ["الاسم", "Name"], desc: ["الوصف", "Description"], badge: ["شارة صغيرة (مثل: جديد)", "Small badge (e.g. New)"], cat: ["القسم", "Section"], price: ["السعر (دينار)", "Price (IQD)"], old_price: ["السعر قبل الخصم (0 = بدون)", "Price before discount (0 = none)"],
    color: ["لون المنتج (يظهر كدائرة)", "Product colour (shown as a dot)"], sizes: ["القياسات (افصل بفاصلة). فارغ = القياسات العامة", "Sizes (comma separated). Empty = general sizes"], images: ["الصور (الأولى هي الرئيسية)", "Photos (the first is the main one)"], video: ["فيديو المنتج (اختياري)", "Product video (optional)"],
    on: ["ظاهر في الموقع", "Visible on the site"], featured: ["يظهر في المعرض الدوّار 360° بالصفحة الرئيسية", "Shown in the 360° showroom on the home page"],
    upload: ["رفع", "Upload"], upload_img: ["رفع صور", "Upload photos"], upload_vid: ["رفع فيديو MP4", "Upload MP4 video"], uploading: ["جارٍ الرفع…", "Uploading…"], choose: ["اختيار", "Choose"], remove: ["إزالة", "Remove"], none: ["بدون", "None"], main: ["رئيسية", "Main"],
    vid_hint: ["فيديو قصير (حتى 30 ميغا تقريباً). يفضّل عمودي 9:16.", "Short video (up to about 30 MB). Vertical 9:16 is best."], or_path: ["أو اختر من الموجود:", "or pick an existing one:"],
    hero: ["الواجهة السينمائية", "Cinematic hero"], slides: ["صور الواجهة (تتبدل تلقائياً)", "Hero photos (rotate automatically)"], eyebrow: ["العنوان الصغير", "Small heading"], title: ["العنوان", "Title"], sub: ["النص", "Text"], cta1: ["الزر الأول", "First button"], cta2: ["الزر الثاني", "Second button"],
    hl_help: ["ضع الكلمة بين *نجمتين* لتظهر ذهبية مميّزة. سطر جديد = سطر جديد.", "Put a word between *asterisks* to make it gold. A new line stays a new line."],
    statement: ["الجملة الكبيرة", "Big statement"], figures: ["الأرقام", "Figures"], value: ["الرقم", "Value"], label: ["الوصف", "Label"], new_fig: ["رقم جديد", "New figure"],
    categories: ["الفئات", "Categories"], cats_help: ["كل فئة تظهر كقسم بالمتجر، بقسم الرجال أو النساء. الزبون يضغط على الفئة فتطلع منتجاتها بس. بعد ما تضيف فئة، روح للمنتجات واختار لكل منتج فئته.", "Each category is a block in the store, in the men's or women's section. Visitors tap it to see only its products. After adding one, open each product and pick its category."],
    category: ["الفئة", "Category"], no_cat: ["بدون فئة", "No category"], gender: ["القسم (رجالي / نسائي)", "Section (men / women)"], new_cat: ["فئة جديدة", "New category"], cover: ["صورة الغلاف", "Cover image"],
    cat_count: ["منتج بهاي الفئة", "products in it"], cat_sub: ["وصف قصير", "Short description"], s_cats: ["تسوّق حسب الفئة", "Shop by category"], cats_home: ["قسم «تسوّق حسب الفئة» بالرئيسية", "“Shop by category” on the home page"],
    btn_txt: ["نص الزر", "Button text"], move_to: ["نقل المحدد إلى فئة", "Move selected to category"], moved: ["انتقلت المنتجات", "Products moved"], cats_of: ["الفئات", "Categories"],
    inventory: ["الجرد والمخزون", "Inventory"], inv_help: ["اكتب كم قطعة عندك من كل قياس. القياس اللي يصير صفر ينقفل بالموقع، ولما كل القياسات تخلص المنتج يصير «نفذت الكمية» تلقائياً.", "Type how many pieces you have in each size. A size at zero is closed on the site; when all sizes run out the product shows “sold out” by itself."],
    track: ["تتبّع المخزون لهذا المنتج", "Track stock for this product"], stock: ["المخزون حسب القياس", "Stock by size"], total: ["المجموع", "Total"], pieces: ["قطعة", "pieces"],
    low_at: ["تنبيه «باقي قليل» عند", "Show “only a few left” at"], show_low: ["اعرض «باقي قطعتين» للزبون", "Show “only a few left” to customers"], low_n: ["قليلة", "Low"], out_n: ["نافذة", "Out"],
    set_all: ["اجعل كل القياسات", "Set every size to"], apply: ["طبّق", "Apply"], all_prod: ["كل المنتجات", "All products"], inv_sum: ["ملخص المخزون", "Stock summary"], sizes_out: ["قياسات نافذة", "sizes sold out"],
    anatomy: ["تشريح البدلة 3D", "Suit anatomy 3D"], ana_help: ["صفحة تشريح البدلة: بدلة ثلاثية الأبعاد تدور، عليها أرقام لأجزاء البدلة. كل منتج مفعّل له «يظهر بالـ3D» يصير لون تختاره الزبون.", "The anatomy page: a turning 3D suit with numbered parts. Every product with “show in 3D” becomes a colour visitors can pick."],
    ana_page: ["نصوص الصفحة", "Page texts"], parts: ["أجزاء البدلة (الأرقام)", "Suit parts (numbers)"], part_at: ["مكان الرقم على البدلة", "Where the number sits"], new_part: ["جزء جديد", "New part"],
    speed3d: ["سرعة الدوران (ثانية لكل لفّة)", "Turn speed (seconds per turn)"], exposure: ["قوة الإضاءة", "Light strength"], rail_on: ["اعرض الراك تحت البدلة", "Show the rail under the suit"],
    eyebrow: ["العنوان الصغير", "Small heading"], parts_t: ["عنوان قائمة الأجزاء", "Parts list heading"], cta_t: ["عنوان آخر الصفحة", "Closing heading"], cta_b: ["نص زر المتجر", "Store button text"],
    look3d: ["شكل البدلة بالـ3D", "3D suit look"], in3d: ["يظهر بصفحة الـ3D", "Show in the 3D page"], on_rail: ["يظهر على الراك", "Show on the rail"],
    pattern: ["نقشة القماش", "Fabric pattern"], p_plain: ["سادة", "Plain"], p_pin: ["مقلّم", "Pinstripe"], p_check: ["كاروهات خفيفة", "Fine check"],
    lapel_t: ["نوع الياقة", "Lapel"], l_notch: ["ياقة عادية", "Notch"], l_peak: ["ياقة مدببة", "Peak"], vest_on: ["مع صدرية", "With waistcoat"], shoes_on: ["مع حذاء", "With shoes"],
    shirt_c: ["لون القميص", "Shirt colour"], tie_c: ["لون الربطة", "Tie colour"], square_c: ["لون منديل الجيب", "Pocket square colour"], btn_n: ["عدد أزرار الجاكيت", "Jacket buttons"],
    color3d: ["لون البدلة بالـ3D", "Suit colour in 3D"], preview3d: ["معاينة مباشرة", "Live preview"], teaser_home: ["بطاقة «تشريح البدلة» بالرئيسية", "“Suit anatomy” card on the home page"],
    s_teaser: ["بطاقة تشريح البدلة", "Suit anatomy card"], shelf_n: ["عدد القطع بالرف", "Pieces on the shelf"], rail_pick: ["البدلات اللي على الراك", "Suits on the rail"], rail_help: ["فعّل البدلات اللي تريدها تنعلق على الراك. البدلة لازم يكون إلها «صورة مقصوصة» بصفحة المنتج.", "Tick the suits you want hanging on the rail. A suit needs a cut-out image in its product page."],
    pt_lapel: ["الياقة", "Lapel"], pt_pocket: ["جيب الصدر", "Breast pocket"], pt_buttons: ["الأزرار", "Buttons"], pt_vest: ["الصدرية", "Waistcoat"], pt_shirt: ["القميص والربطة", "Shirt and tie"], pt_shoulder: ["الكتف", "Shoulder"], pt_cuff: ["طرف الكم", "Cuff"], pt_flaps: ["الجيوب الجانبية", "Flap pockets"], pt_trousers: ["البنطلون", "Trousers"], pt_vent: ["الفتحة الخلفية", "Back vent"], pt_collar: ["الياقة الخلفية", "Back collar"],
    hero_sl: ["الواجهة السينمائية (سلايدر)", "Cinematic hero (slider)"], hero_help: ["كل شريحة: صورة موديل بدون خلفية + خلفية + عنوان ونص وزرين. الشرائح تتبدل وحدها ويقدر الزبون يسحبها.", "Each slide: a cut-out model + background + title, text and two buttons. Slides change by themselves and can be swiped."],
    slide: ["شريحة", "Slide"], new_slide: ["شريحة جديدة", "New slide"], slide_fig: ["صورة الموديل بدون خلفية (PNG شفاف)", "Model cut-out (transparent PNG)"], slide_bg: ["صورة الخلفية", "Background image"],
    btn1: ["نص الزر الأول", "First button text"], btn2: ["نص الزر الثاني", "Second button text"], link1: ["رابط الزر الأول", "First button link"], link2: ["رابط الزر الثاني", "Second button link"],
    link_wa_h: ["اكتب wa لفتح واتساب، أو shop.html أو men.html أو #story", "Type wa for WhatsApp, or shop.html, men.html, #story"], interval: ["مدة كل شريحة (ثواني)", "Seconds per slide"],
    rail: ["الراك (علاقة البدلات)", "Clothes rail"], rail_help: ["تظهر هنا كل البدلات اللي إلها صورة بدون خلفية. الزبون يختار بدلة فتطلع قدام مع تاغ السعر، ويسحب التاغ حتى تنزل بطاقة التفاصيل.", "Every suit with a cut-out image hangs here. Tap one and it comes forward with its price tag; tap the tag to drop the details card."],
    marquee: ["الشريط المتحرك فوق", "Moving strip on top"], speed360: ["ثواني اللفة الكاملة", "Seconds per full turn"],
    cut_img: ["صورة البدلة بدون خلفية (للراك و360)", "Cut-out suit (rail & 360°)"], back_img: ["صورة الظهر بدون خلفية (اختياري)", "Back view cut-out (optional)"], back_h: ["إذا ما حطيت صورة ظهر، يطلع ظل ذهبي للبدلة من ورا.", "Without a back photo, a golden silhouette shows from behind."],
    details: ["بطاقة التفاصيل (تنزل من التاغ)", "Details card (drops from the tag)"], d_material: ["القماش", "Fabric"], d_care: ["العناية", "Care"], d_fit: ["القصّة والقياس", "Fit & size"], d_origin: ["المصدر", "Origin"],
    s_rail: ["الراك", "Rail"], m_hero: ["الواجهة السينمائية", "Cinematic hero"], m_rail: ["الراك", "Rail"],
    mo_heroZoom: ["زوم الكاميرا البطيء", "Slow camera zoom"], mo_heroZoom_h: ["الخلفية والموديل يقربون ببطء.", "Background and model slowly move closer."],
    mo_heroBody: ["حركة الجسم الخفيفة", "Subtle body movement"], mo_heroBody_h: ["الموديل يتنفس ويتبع الماوس شوية.", "The model breathes and follows the mouse a little."],
    mo_heroText: ["ظهور الكلام كلمة كلمة", "Word-by-word text"], mo_heroText_h: ["العنوان يطلع كلمة ورا كلمة مع خط ذهبي.", "The title rises word by word with a gold line."],
    mo_heroAuto: ["تبديل الشرائح تلقائياً", "Auto-play slides"], mo_heroAuto_h: ["إذا طفيته، الزبون يبدل بالأسهم أو السحب.", "When off, visitors switch with arrows or swipe."],
    mo_railSwing: ["تاغ السعر يتمرجح", "Swinging price tag"], mo_railSwing_h: ["التاغ يتمرجح لما تطلع البدلة قدام.", "The tag swings when a suit comes forward."],
    pw_login_h: ["ادخل كلمة سر لوحة التحكم.", "Enter the control panel password."], use_token: ["الدخول بالرمز (أول مرة أو إذا نسيت كلمة السر)", "Sign in with the token (first time, or forgotten password)"], use_pw: ["الدخول بكلمة السر", "Sign in with the password"],
    set_pw: ["كلمة سر للوحة", "Panel password"], set_pw_h: ["بعدها تدخل بكلمة السر بس من أي جهاز، بدون الرمز. 8 أحرف أو أكثر.", "Afterwards you sign in with just this password from any device. 8+ characters."],
    pw_set_ok: ["انحفظت كلمة السر ✓ تشتغل خلال دقيقة تقريباً.", "Password saved ✓ It works in about a minute."], pw_short: ["كلمة السر لازم 8 أحرف أو أكثر.", "The password needs 8 or more characters."],
    gh: ["النشر على GitHub", "GitHub publishing"], gh_token: ["رمز GitHub (Token)", "GitHub token"], gh_help: ["من GitHub ← Settings ← Developer settings ← Fine-grained tokens: اختار هذا المستودع وفعّل Contents: Read and write.", "GitHub → Settings → Developer settings → Fine-grained tokens: pick this repository and allow Contents: Read and write."],
    gh_owner: ["اسم الحساب", "Account"], gh_repo: ["المستودع", "Repository"], gh_branch: ["الفرع", "Branch"], gh_bad: ["الرمز غلط أو ما عنده صلاحية كتابة على المستودع.", "The token is wrong or cannot write to this repository."],
    gh_saved: ["انحفظ ✓ الموقع يتحدث خلال دقيقة تقريباً.", "Saved ✓ The site updates in about a minute."], logout: ["تسجيل خروج", "Log out"], gh_on: ["متصل بـ GitHub", "Connected to GitHub"],
    carousel: ["الدوران 360° (بدلة بدون خلفية)", "360° turn (cut-out suit)"], car_help: ["المنتجات المعلّمة «في المعرض 360°» تظهر هنا. اسحبها للتدوير.", "Products marked “In 360° showroom” appear here."],
    anatomy: ["تشريح البدلة (النقاط التفاعلية)", "Suit anatomy (hotspots)"], anat_help: ["اضغط على الصورة لوضع النقطة المختارة في مكانها.", "Click the image to place the selected point."], point: ["نقطة", "Point"], new_point: ["نقطة جديدة", "New point"], image: ["الصورة", "Image"], text: ["النص", "Text"],
    band: ["شريط الفيديو العريض", "Wide video band"], reels: ["فيديوهات المعرض", "Showroom videos"], new_reel: ["فيديو جديد", "New video"], poster: ["صورة الغلاف", "Cover image"],
    steps: ["خطوات الطلب", "Order steps"], new_step: ["خطوة جديدة", "New step"], cta: ["دعوة للطلب (صورة كبيرة)", "Call to action (big photo)"], sections: ["إظهار أقسام الصفحة الرئيسية", "Show home page sections"],
    s_statement: ["الجملة والأرقام", "Statement & figures"], s_carousel: ["المعرض 360°", "360° showroom"], s_anatomy: ["تشريح البدلة", "Suit anatomy"], s_band: ["شريط الفيديو", "Video band"], s_reels: ["فيديوهات المعرض", "Showroom videos"], s_steps: ["خطوات الطلب", "Order steps"], s_cta: ["دعوة للطلب", "Call to action"], s_contact: ["التواصل والخريطة", "Contact & map"],
    banner: ["صورة الغلاف (فارغ = غلاف أخضر أنيق)", "Banner photo (empty = elegant green banner)"], page_on: ["الصفحة مفعّلة وتظهر في القائمة", "Page is on and in the menu"], empty_t: ["نص عندما لا توجد منتجات", "Text when there are no products"],
    c_name: ["اسم الشركة الكامل", "Full company name"], c_short: ["الاسم المختصر", "Short name"], tagline: ["الشعار النصي", "Tagline"], logo: ["الشعار", "Logo"], phone: ["رقم الهاتف (يظهر للزبائن)", "Phone (shown to customers)"],
    wa_num: ["رقم واتساب الذي تصله الطلبات (الكول سنتر)", "WhatsApp number that receives orders (call centre)"], wa_help: ["بأي صيغة، مثل 07836556325 أو +964 783 655 6325.", "Any format, e.g. 07836556325 or +964 783 655 6325."],
    insta: ["رابط انستغرام", "Instagram link"], fb: ["رابط فيسبوك", "Facebook link"], tiktok: ["رابط تيك توك", "TikTok link"], address: ["العنوان", "Address"], hours: ["أوقات العمل", "Opening hours"], map_url: ["رابط خرائط Google", "Google Maps link"], lat: ["خط العرض", "Latitude"], lng: ["خط الطول", "Longitude"],
    map_help: ["تقدر تلصق رابط الخريطة وتضغط «استخراج» لتعبئة الإحداثيات.", "Paste a map link and press “Extract” to fill the coordinates."], extract: ["استخراج", "Extract"],
    delivery: ["سعر التوصيل (دينار)", "Delivery price (IQD)"], delivery_note: ["وصف التوصيل", "Delivery note"], currency: ["العملة", "Currency"], men_sizes: ["قياسات الرجالي العامة", "General men's sizes"], women_sizes: ["قياسات النسائي العامة", "General women's sizes"],
    show_prices: ["إظهار الأسعار", "Show prices"], track: ["تسجيل نقرات واتساب للإحصاءات", "Record WhatsApp clicks for statistics"], tpl: ["رسالة طلب المنتج", "Product order message"], cart_intro: ["بداية رسالة السلة", "Bag message intro"], vars: ["متغيرات:", "Variables:"], test: ["فتح رسالة تجريبية", "Open a test message"],
    no_pay: ["لا يوجد دفع إلكتروني: الطلب يصل كرسالة واتساب للكول سنتر، والدفع نقداً عند الاستلام.", "No online payment: the order arrives as a WhatsApp message to the call centre, and customers pay cash on delivery."],
    k_products: ["منتجات ظاهرة", "Visible products"], k_wa: ["طلبات واتساب (30 يوم)", "WhatsApp orders (30 days)"], k_views: ["مشاهدات المنتجات (30 يوم)", "Product views (30 days)"], k_women: ["منتجات نسائية", "Women's products"],
    top: ["الأكثر طلباً", "Most requested"], no_data: ["لا توجد بيانات بعد", "No data yet"], quick: ["إجراءات سريعة", "Quick actions"], when: ["الوقت", "Time"], what: ["المنتج", "Product"], src: ["المصدر", "Source"], lang: ["اللغة", "Language"], csv: ["تصدير CSV", "Export CSV"],
    ui_help: ["كل كلمة تظهر في الموقع (الأزرار، القوائم، النماذج). اتركها فارغة لاستخدام النص الأصلي.", "Every word on the site (buttons, menus, forms). Leave empty to use the original."], search: ["بحث…", "Search…"],
    def_lang: ["لغة الموقع الافتراضية", "Default site language"], intro_on: ["حركة البداية (الشعار) عند أول زيارة", "Opening animation (logo) on first visit"], intro_text: ["النص الصغير تحت الاسم في البداية", "Small text under the name in the intro"],
    provider: ["مزوّد الترجمة", "Translation provider"], glossary: ["مصطلحات ثابتة (لا تُترجم آلياً)", "Fixed terms (never machine-translated)"], fill: ["ترجمة كل الحقول الفارغة", "Translate every empty field"], fill_h: ["يملأ اللغات الفارغة من اللغة المكتوبة. راجع الكردية قبل النشر.", "Fills empty languages from the one that is written. Review Kurdish before publishing."], new_term: ["مصطلح جديد", "New term"],
    export: ["تنزيل نسخة (JSON)", "Download backup (JSON)"], import: ["استيراد نسخة", "Import backup"], reset: ["إعادة المحتوى الأصلي", "Reset to original content"], reset_q: ["ستُحذف كل التعديلات. متابعة؟", "All edits will be lost. Continue?"], imported: ["تم الاستيراد، اضغط حفظ", "Imported, press Save"], srv_bk: ["نسخ الخادم التلقائية", "Automatic server backups"],
    pw_old: ["كلمة المرور الحالية", "Current password"], pw_new: ["كلمة المرور الجديدة (8 أحرف على الأقل)", "New password (min. 8 characters)"], pw_change: ["تغيير كلمة المرور", "Change password"], pw_changed: ["تم التغيير، سجّل الدخول من جديد", "Changed, sign in again"],
    must_change: ["أنت تستخدم كلمة المرور الأولى. غيّرها من صفحة الحساب.", "You are using the first password. Change it on the Account page."], local_note: ["وضع المعاينة: البيانات في هذا المتصفح فقط. للنشر الحقيقي شغّل الخادم.", "Preview mode: data stays in this browser. Run the server for real publishing."],
    shop: ["المتجر والأسعار", "Store & prices"], motion: ["الحركات والأنيميشن", "Animations"],
    sale_price: ["سعر التخفيض (0 = بدون تخفيض)", "Sale price (0 = no discount)"], sale_s: ["بعد التخفيض", "Sale"], price_s: ["السعر", "Price"], hide_price: ["إخفاء السعر («السعر عند الطلب»)", "Hide price (“price on request”)"], sold_out: ["نفدت الكمية", "Sold out"],
    shown_price: ["السعر الظاهر للزبون", "Price the customer sees"], price_req: ["السعر عند الطلب", "Price on request"], off: ["خصم", "off"],
    bulk: ["تعديل جماعي", "Bulk edit"], bulk_h: ["حدّد منتجات بالمربع، أو اترك الكل بدون تحديد ليطبق على كل المنتجات الظاهرة بالقائمة.", "Tick products, or tick none to apply to every product in the list."],
    pct: ["نسبة الخصم %", "Discount %"], apply_sale: ["تطبيق الخصم", "Apply discount"], clear_sale: ["إزالة الخصم", "Remove discount"], hide_p: ["إخفاء السعر", "Hide price"], show_p: ["إظهار السعر", "Show price"], del_sel: ["حذف المحدد", "Delete selected"], selected: ["محدد", "selected"], applied: ["تم التطبيق على", "Applied to"], sel_all: ["تحديد الكل", "Select all"],
    g_sale: ["تخفيض على كل المتجر", "Store-wide discount"], g_sale_on: ["تفعيل التخفيض العام", "Turn on the store-wide discount"], g_sale_h: ["ينطبق على كل منتج ما عنده سعر تخفيض خاص. السعر يُقرّب لأقرب 250 دينار.", "Applies to every product without its own sale price. Prices round to the nearest 250 IQD."], sale_label: ["نص شارة التخفيض", "Discount badge text"],
    shop_page: ["صفحة المتجر", "Store page"], prices_tbl: ["أسعار كل المنتجات", "All product prices"], go_products: ["إدارة المنتجات والأسعار", "Manage products & prices"], k_sale: ["منتجات بتخفيض", "Products on sale"],
    m_general: ["حركات عامة", "General"], m_story: ["سكرول «تشريح البدلة»", "“Anatomy of a suit” scroll"], m_ring: ["المعرض الدوّار 360°", "360° showroom"], m_doors: ["الأبواب", "Doors"], m_shop: ["الرف وعرض المنتج", "Shelf & product stage"], m_steps: ["خطوات الطلب", "Order steps"],
    mo_intro: ["حركة البداية (الشعار والاسم)", "Opening animation (logo and name)"], mo_intro_h: ["تظهر مرة وحدة بكل زيارة.", "Shown once per visit."],
    mo_heroWords: ["الكلمة المتبدلة بالواجهة", "Rotating word in the hero"], mo_heroWords_h: ["مثل: للعرس ← للدوام ← للسهرة.", "Like: for the wedding → for work → for the evening."],
    mo_kenburns: ["تقريب بطيء لصور الواجهة", "Slow zoom on hero photos"], mo_kenburns_h: ["حركة سينمائية خفيفة على الصورة.", "A light cinematic move on the photo."],
    mo_reveal: ["ظهور العناصر عند السكرول", "Reveal items on scroll"], mo_reveal_h: ["النصوص والبطاقات تطلع بنعومة.", "Texts and cards fade up softly."],
    mo_statement: ["إضاءة الجملة الكبيرة كلمة كلمة", "Light the big statement word by word"], mo_statement_h: ["تنور الكلمات مع السكرول.", "Words light up as you scroll."],
    mo_story: ["تشغيل سكرول تشريح البدلة", "Run the suit anatomy scroll"], mo_story_h: ["إذا أطفأته تظهر الفصول كبطاقات عادية.", "When off, the chapters show as plain cards."],
    mo_storyGrade: ["اللون الأزرق الليلي على الصورة", "Blue night grade on the photo"], mo_storyGrade_h: ["مثل الفيديو: أزرق بالتفاصيل وألوان حقيقية بالإطلالة الكاملة.", "Like the reel: blue on details, true colour on the full look."],
    mo_storyLength: ["طول السكرول لكل فصل", "Scroll length per chapter"], mo_storyLength_h: ["أكبر = حركة أبطأ وأهدأ.", "Bigger = slower, calmer motion."],
    mo_ring: ["المعرض ثلاثي الأبعاد", "3D showroom"], mo_ring_h: ["إذا أطفأته يظهر كشبكة صور.", "When off it shows as a grid."],
    mo_ringSpin: ["دوران تلقائي", "Auto spin"], mo_ringSpin_h: ["يدور لحاله لما الزبون ما يلمسه.", "Turns by itself when untouched."],
    mo_ringDrift: ["ميلان مع الماوس", "Tilt with the mouse"], mo_ringDrift_h: ["يميل شوية مع حركة الماوس.", "Leans a little with the mouse."],
    mo_doors: ["فتح الأبواب", "Opening doors"], mo_doors_h: ["الباب ينفتح عند المرور أو بالسكرول على الموبايل.", "Doors open on hover, or on scroll on phones."],
    mo_shelfGlow: ["إضاءة الرف البرتقالية", "Orange shelf light"], mo_shelfGlow_h: ["شريط LED تحت كل رف مثل فيديو الأحذية.", "An LED strip under each shelf, like the shoe reel."],
    mo_spotlight: ["انتقال المنتج للوسط", "Product slides to centre"], mo_spotlight_h: ["المنتج يكبر على منصة مضيئة والبقية على الجوانب.", "The product grows on a lit plinth, the rest at the sides."],
    mo_slideOrder: ["اسحب للطلب", "Slide to order"], mo_slideOrder_h: ["بدل زر واتساب عادي، الزبون يسحب الزر للطلب.", "Instead of a plain button, the customer slides to order."],
    mo_stack: ["تكديس بطاقات الخطوات", "Stacking step cards"], mo_stack_h: ["البطاقات تتراكب فوق بعض مع السكرول.", "Cards stack on each other as you scroll."],
    sec_order: ["ترتيب وإظهار أقسام الصفحة الرئيسية", "Order and show home page sections"], words: ["الكلمات المتبدلة (افصل بـ |)", "Rotating words (separate with |)"],
    s_story: ["تشريح البدلة (سكرول)", "Suit anatomy (scroll)"], s_doors: ["الأبواب", "Doors"], s_shelf: ["الرف", "Shelf"],
    story: ["سكرول «تشريح البدلة»", "“Anatomy of a suit” scroll"], story_h: ["كل فصل = شاشة. اختار فصل «تقريب» واضغط على الصورة لتحديد مكان الكاميرا.", "Each chapter is one screen. Pick a “zoom” chapter and click the photo to set where the camera looks."],
    chapter: ["فصل", "Chapter"], new_ch: ["فصل جديد", "New chapter"], ch_type: ["نوع الفصل", "Chapter type"], t_title: ["عنوان افتتاحي", "Opening title"], t_zoom: ["تقريب على تفصيل", "Zoom on a detail"], t_lineup: ["صف الألوان (كل المنتجات)", "Colour lineup (all products)"], t_end: ["الخاتمة مع الأزرار", "Ending with buttons"],
    zoom: ["التقريب (1 = الصورة كاملة)", "Zoom (1 = whole photo)"], tone: ["اللون", "Colour"], tone_blue: ["أزرق ليلي", "Night blue"], tone_mid: ["نص", "Half"], tone_real: ["ألوان حقيقية", "True colour"], spec: ["سطر التفاصيل الصغير", "Small detail line"], place: ["تحديد المكان", "Set the spot"],
    doors: ["الأبواب المقوّسة", "Arched doors"], door: ["باب", "Door"], new_door: ["باب جديد", "New door"], link: ["الرابط", "Link"], link_h: ["مثل: shop.html أو men.html أو women.html أو index.html#contact", "e.g. shop.html, men.html, women.html or index.html#contact"], door_color: ["لون الباب", "Door colour"], door_img: ["الصورة خلف الباب", "Photo behind the door"],
    shelf: ["الرف المضيء", "Lit shelf"], step_img: ["صورة الخطوة", "Step photo"],
    leave: ["لديك تغييرات غير محفوظة", "You have unsaved changes"], welcome: ["أهلاً بك 👋", "Welcome 👋"], open_p: ["فتح في الموقع", "Open on site"], quota: ["مساحة المتصفح ممتلئة، شغّل الخادم أو استخدم صوراً أصغر", "Browser storage is full; run the server or use smaller images"]
  };
  let AL = M.store.get("mmadmin.lang", "ar");
  const T = (k) => { const v = A[k]; return v ? v[AL === "en" ? 1 : 0] : k; };
  const applyAL = () => { document.documentElement.lang = AL; document.documentElement.dir = AL === "en" ? "ltr" : "rtl"; };

  /* ---------------- state ---------------- */
  let D = null, dirty = false, token = M.store.sget("mmadmin.token"), view = (location.hash || "#dashboard").slice(1), events = [];
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const get = (o, p) => p.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
  const set = (o, p, v) => { const ks = p.split("."); let a = o; ks.slice(0, -1).forEach((k, i) => { if (a[k] == null) a[k] = /^\d+$/.test(ks[i + 1]) ? [] : {}; a = a[k]; }); a[ks[ks.length - 1]] = v; };
  const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const src = (u) => (!u ? "" : /^(data:|https?:|blob:)/.test(u) ? u : (typeof ghPrev !== "undefined" && ghPrev[u]) || "../" + u);
  const ml0 = () => ({ ar: "", en: "", ckb: "" });
  const IC = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>', layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17.5l9 5 9-5"/>', cube: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M3 7l9 5 9-5"/>', grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>', layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    pages: '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4"/><path d="M3 7v14h12"/>', build: '<path d="M4 21V5l8-3 8 3v16"/><path d="M9 21v-5h6v5"/>', wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    type: '<path d="M4 7V5h16v2M9 19h6M12 5v14"/>', brush: '<path d="M14 4l6 6-9 9H5v-6z"/>', lang: '<path d="M4 5h9M8.5 3v2M6 5c0 5 4 8 7 9M11 5c-1 5-4 8-7 9"/><path d="M13 21l4-9 4 9M14.5 18h5"/>', save: '<path d="M5 3h12l4 4v14H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>', down: '<path d="M12 5v14M6 13l6 6 6-6"/>', copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>', trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3"/>',
    pen: '<path d="M4 20h4L20 8l-4-4L4 16z"/>', ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>', img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>', video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="M16 10l5-3v10l-5-3"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', star: '<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.3L12 17.5 6.5 20.4l1-6.3L3 9.7l6.2-.9z"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>', spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>', pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>'
  };
  const I = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ""}</svg>`;

  function toast(msg, kind) { const el = document.createElement("div"); el.className = "toast " + (kind || ""); el.textContent = msg; $("#toasts").appendChild(el); setTimeout(() => el.remove(), 3400); }
  function ask(msg) {
    return new Promise((ok) => {
      const d = document.createElement("div"); d.className = "dlg";
      d.innerHTML = `<div role="dialog" aria-modal="true"><p>${esc(msg)}</p><div class="row end"><button class="btn" data-a="0">${T("cancel")}</button><button class="btn pri" data-a="1">${T("ok")}</button></div></div>`;
      document.body.appendChild(d); $$("[data-a]", d).forEach((b) => (b.onclick = () => { d.remove(); ok(b.dataset.a === "1"); })); $('[data-a="1"]', d).focus();
    });
  }
  /* static hosting: the panel saves straight into the GitHub repository */
  const GHK = "mmadmin.gh";
  const ghGuess = () => { const h = location.hostname, seg = location.pathname.split("/").filter(Boolean); return { owner: /\.github\.io$/.test(h) ? h.split(".")[0] : "", repo: /\.github\.io$/.test(h) ? (seg[0] && seg[0] !== "admin" ? seg[0] : h) : "", branch: "main" }; };
  const ghCfg = () => Object.assign(ghGuess(), M.store.get(GHK, {}) || {});
  const GHM = () => !M.api && /^https?:$/.test(location.protocol) && !/^(localhost|127\.|\[::1\])/.test(location.hostname);
  const ghPrev = {};
  async function gh(path, opt = {}, c = ghCfg()) {
    const r = await fetch(`https://api.github.com/repos/${c.owner}/${c.repo}${path}`, Object.assign({}, opt, { headers: Object.assign({ Accept: "application/vnd.github+json", Authorization: "Bearer " + c.token, "X-GitHub-Api-Version": "2022-11-28" }, opt.headers || {}) }));
    if (r.status === 401) { M.store.set(GHK, Object.assign(ghCfg(), { token: "" })); token = null; loginView(); throw new Error("login"); }
    return r;
  }
  const b64 = (str) => { const u = new TextEncoder().encode(str); let bin = ""; for (let i = 0; i < u.length; i += 0x8000) bin += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(bin); };
  async function ghPut(file, content64, msg) {
    const c = ghCfg(); let sha;
    const g = await gh(`/contents/${file}?ref=${encodeURIComponent(c.branch)}`, { cache: "no-store" }); if (g.ok) sha = (await g.json()).sha;
    const r = await gh(`/contents/${file}`, { method: "PUT", body: JSON.stringify({ message: msg, content: content64, branch: c.branch, sha }) });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || r.status);
  }
  const u8b64 = (u) => { let b = ""; u.forEach((x) => (b += String.fromCharCode(x))); return btoa(b); }, b64u8 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
  async function pwKey(pw, salt, iter) { const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"]); return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: iter, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]); }
  async function sealToken(pw) {
    const c = ghCfg(), salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), iter = 600000;
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await pwKey(pw, salt, iter), new TextEncoder().encode(c.token)));
    const a = { v: 1, iter, salt: u8b64(salt), iv: u8b64(iv), data: u8b64(ct), owner: c.owner, repo: c.repo, branch: c.branch };
    await ghPut("data/auth.json", b64(JSON.stringify(a)), "update panel password"); ghAuth = a;
  }
  async function openToken(a, pw) { return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64u8(a.iv) }, await pwKey(pw, b64u8(a.salt), a.iter), b64u8(a.data))); }
  let ghAuth, ghTok = false;
  async function api(path, opt = {}) {
    const r = await fetch(M.root() + "api/" + path, Object.assign({ headers: { "Content-Type": "application/json", Authorization: "Bearer " + (token || "") } }, opt));
    const j = r.status === 204 ? {} : await r.json().catch(() => ({}));
    if (r.status === 401 && path !== "login") { token = null; M.store.sset("mmadmin.token", ""); loginView(); throw new Error("login"); }
    if (!r.ok) throw new Error(j.error || r.status);
    return j;
  }

  /* ---------------- translation ---------------- */
  async function translateText(text, to, from) {
    if (!text || !String(text).trim()) return "";
    const cfg = D.translate, gl = (cfg.glossary || []).filter((g) => g[from]);
    let s = String(text);
    gl.forEach((g, i) => { s = s.split(g[from]).join(`[[${i}]]`); });
    let out;
    if (M.api) out = (await api("translate", { method: "POST", body: JSON.stringify({ text: s, from, to, provider: cfg.provider, libreUrl: cfg.libreUrl, libreKey: cfg.libreKey }) })).text;
    else {
      const res = [];
      for (const ln of s.split("\n")) {
        if (!ln.trim()) { res.push(ln); continue; }
        try { const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(ln)}`); const j = await r.json(); res.push(j[0].map((x) => x[0]).join("")); }
        catch (e) { const r2 = await fetch(`https://api.mymemory.translated.net/get?langpair=${from}|${to}&q=${encodeURIComponent(ln)}`); const j2 = await r2.json(); res.push(j2.responseData.translatedText); }
      }
      out = res.join("\n");
    }
    gl.forEach((g, i) => { out = out.replace(new RegExp(`\\[\\s*\\[\\s*${i}\\s*\\]\\s*\\]`, "g"), g[to] || g[from]); });
    return out.replace(/\*\s+([^*\n]*?)\s+\*/g, "*$1*");
  }
  /* edited multilingual objects → which languages were typed by hand */
  const pend = new Map();
  const markEdit = (o, l) => { if (!o || typeof o !== "object") return; if (!pend.has(o)) pend.set(o, new Set()); pend.get(o).add(l); updPend(); };
  const updPend = () => { const b = $("#pendN"); if (b) { b.textContent = pend.size || ""; b.hidden = !pend.size; } };
  const srcLang = (o, ed) => (ed && ed.size ? (ed.has("ar") && o.ar ? "ar" : [...ed].find((l) => o[l]) || "ar") : o.ar ? "ar" : LANGS.find((l) => o[l]) || "ar");
  async function trObj(o, onlyEmpty) {
    const ed = pend.get(o), from = srcLang(o, ed), text = o[from];
    if (!text || !String(text).trim()) { pend.delete(o); return; }
    for (const l of LANGS) {
      if (l === from || (ed && ed.has(l) && !onlyEmpty)) continue;
      if (onlyEmpty && o[l]) continue;
      o[l] = await translateText(text, l, from);
    }
    pend.delete(o);
  }
  async function translatePending() {
    if (!pend.size) return 0;
    toast(T("translating"));
    let fail = 0;
    for (const o of [...pend.keys()]) { try { await trObj(o); } catch (e) { fail++; if (e.message === "login") throw e; } }
    updPend(); if (fail) toast(T("tr_fail") + ` (${fail})`, "err");
    return fail;
  }
  function mlObjs(obj, out = []) {
    if (obj && typeof obj === "object") {
      if (!Array.isArray(obj) && "ar" in obj && "en" in obj && "ckb" in obj) out.push(obj);
      else Object.keys(obj).forEach((k) => k !== "ui" && k !== "translate" && mlObjs(obj[k], out));
    }
    return out;
  }

  /* ---------------- uploads ---------------- */
  function compress(file, keepPng) {
    return new Promise((ok, no) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const max = 1800, k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        ok(c.toDataURL(keepPng && /png/.test(file.type) ? "image/png" : "image/jpeg", 0.86));
      };
      img.onerror = no; img.src = url;
    });
  }
  async function upload(files, kind) {
    const urls = [];
    for (const f of files) {
      if (!/^image\//.test(f.type)) continue;
      const data = await compress(f, kind === "png");
      if (M.api) urls.push((await api("upload", { method: "POST", body: JSON.stringify({ data }) })).url);
      else if (GHM() && token === "gh") {
        const ext = /^data:image\/png/.test(data) ? "png" : "jpg", name = `data/uploads/${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}.${ext}`;
        await ghPut(name, data.split(",")[1], "upload image"); ghPrev[name] = data; urls.push(name);
      } else urls.push(data);
    }
    return urls;
  }

  /* ---------------- saving ---------------- */
  function markDirty() { dirty = true; const d = $("#dirty"); if (d) d.classList.add("on"); }
  async function save(withTr) {
    const btns = $$("#saveB,#saveOnly"); btns.forEach((b) => (b.disabled = true));
    try {
      if (withTr && pend.size) { await translatePending(); render(); }
      let msg = T("saved");
      if (M.api) await api("content", { method: "PUT", body: JSON.stringify(D) });
      else if (GHM() && token === "gh") { await ghPut("data/content.json", b64(JSON.stringify(D, null, 1)), "update site content"); msg = T("gh_saved"); }
      else localStorage.setItem("mm.content.v1", JSON.stringify(D));
      dirty = false; $("#dirty").classList.remove("on"); toast(msg, "ok");
    } catch (e) { if (e.message !== "login") toast(/quota/i.test(e.name + e.message) ? T("quota") : String(e.message), "err"); }
    btns.forEach((b) => (b.disabled = false));
  }
  addEventListener("beforeunload", (e) => { if (dirty) { e.preventDefault(); e.returnValue = T("leave"); } });
  addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "s") { e.preventDefault(); if (D && token) save(D.translate.auto !== false); } if (e.key === "Escape") closeDrawer(); });

  /* ---------------- field builders ---------------- */
  function fld(label, path, o = {}) {
    const v = get(D, path), val = v == null ? "" : Array.isArray(v) ? v.join(", ") : v;
    let inp;
    if (o.select) inp = `<select class="inp" data-path="${path}">${o.select.map(([k, l]) => `<option value="${esc(k)}" ${String(k) === String(val) ? "selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
    else if (o.area) inp = `<textarea class="inp" data-path="${path}" rows="${o.rows || 3}" ${o.dir ? `dir="${o.dir}"` : ""}>${esc(val)}</textarea>`;
    else inp = `<input class="inp" data-path="${path}" type="${o.num ? "number" : o.type || "text"}" ${o.num ? 'data-num="1"' : ""} ${o.step ? `step="${o.step}"` : ""} ${o.min != null ? `min="${o.min}"` : ""} ${o.list ? 'data-list="1"' : ""} ${o.dir ? `dir="${o.dir}"` : ""} value="${esc(val)}" ${o.ph ? `placeholder="${esc(o.ph)}"` : ""}>`;
    return `<label class="fld${o.cls ? " " + o.cls : ""}"><span>${esc(label)}</span>${inp}${o.help ? `<small>${esc(o.help)}</small>` : ""}</label>`;
  }
  function ml(label, path, o = {}) {
    let v = get(D, path); if (!v || typeof v !== "object") { set(D, path, ml0()); v = get(D, path); }
    return `<div class="ml"><div class="ml-h"><span>${esc(label)}</span><button type="button" class="tr-b" data-tr="${path}">${I("lang")}${T("tr_btn")}</button></div>
      ${LANGS.map((l) => { const at = `data-path="${path}.${l}" dir="${l === "en" ? "ltr" : "rtl"}" lang="${l}"`;
        return `<div class="ml-r"><span class="lt">${LN[l]}</span>${o.area ? `<textarea class="inp" ${at} rows="${o.rows || 2}">${esc(v[l] || "")}</textarea>` : `<input class="inp" ${at} value="${esc(v[l] || "")}">`}</div>`; }).join("")}
      ${o.help ? `<small class="help">${esc(o.help)}</small>` : ""}</div>`;
  }
  const sw = (label, path) => `<label class="sw"><input type="checkbox" data-path="${path}" data-bool="1" ${get(D, path) ? "checked" : ""}><i></i><span>${esc(label)}</span></label>`;
  function bind(root, after) {
    $$("[data-path]", root).forEach((el) => {
      const p = el.dataset.path;
      const h = () => {
        let v = el.dataset.bool ? el.checked : el.value;
        if (el.dataset.num) v = v === "" ? 0 : Number(v);
        if (el.dataset.list) v = v.split(/[,،]/).map((x) => x.trim()).filter(Boolean).map((x) => (/^\d+$/.test(x) ? +x : x));
        set(D, p, v); markDirty();
        const m = /^(.*)\.(ar|en|ckb)$/.exec(p); if (m && el.closest(".ml")) markEdit(get(D, m[1]), m[2]);
        after && after(p, v, el);
      };
      el.addEventListener(el.dataset.bool || el.tagName === "SELECT" ? "change" : "input", h);
    });
    $$("[data-tr]", root).forEach((b) => (b.onclick = async () => {
      const o = get(D, b.dataset.tr); b.classList.add("busy");
      try { if (!pend.has(o)) pend.set(o, new Set([srcLang(o)])); await trObj(o); markDirty(); render(); toast(T("tr_done"), "ok"); } catch (e) { if (e.message !== "login") toast(T("tr_fail"), "err"); }
      b.classList.remove("busy");
    }));
  }
  function imgOne(path, o = {}) {
    const v = get(D, path);
    return `<div class="up1"><div class="pv${o.round ? " round" : ""}">${v ? `<img src="${esc(src(v))}" alt="">` : I("img")}</div><div class="col"><span class="lbl">${esc(o.label || T("image"))}</span><div class="row"><label class="btn sm">${I("img")}${T("choose")}<input type="file" accept="image/*" hidden data-img1="${path}" ${o.png ? 'data-png="1"' : ""}></label>${v ? `<button type="button" class="btn sm dan" data-clr="${path}">${T("remove")}</button>` : ""}</div></div></div>`;
  }
  function imgList(path, label) {
    const arr = get(D, path) || [];
    return `<div class="fld"><span>${esc(label)}</span><div class="imgs" data-list-path="${path}">${arr.map((u, i) => `<div class="thumb" draggable="true" data-i="${i}"><img src="${esc(src(u))}" alt="">${i === 0 ? `<b class="main-b">${T("main")}</b>` : ""}<div class="t-act"><button type="button" data-mv="-1" data-i="${i}" title="${T("up")}">${I("up")}</button><button type="button" data-rmi="${i}" title="${T("remove")}">${I("x")}</button></div></div>`).join("")}
      <label class="thumb add">${I("plus")}<span>${T("upload_img")}</span><input type="file" accept="image/*" multiple hidden data-imgs="${path}"></label></div></div>`;
  }
  /* switch with a help line */
  const swh = (label, help, path) => `<label class="sw swh"><input type="checkbox" data-path="${path}" data-bool="1" ${get(D, path) ? "checked" : ""}><i></i><span>${esc(label)}<small>${esc(help)}</small></span></label>`;
  const r250 = (n) => Math.round(n / 250) * 250;
  /* effective price as the site computes it */
  function effPrice(p) {
    const price = Number(p.price) || 0, sp = Number(p.salePrice) || 0, g = D.shop.sale || {};
    if (p.hidePrice || !price) return { show: false };
    if (sp > 0 && sp < price) return { show: true, now: sp, was: price, pct: Math.round((1 - sp / price) * 100) };
    if (g.on && +g.percent > 0) { const now = r250(price * (1 - g.percent / 100)); return { show: true, now, was: price, pct: +g.percent, global: true }; }
    return { show: true, now: price };
  }
  const priceTxt = (p) => { const e = effPrice(p); return !e.show ? T("price_req") : e.was ? `${M.num(e.now)} IQD <s>${M.num(e.was)}</s> <b class="off">−${e.pct}%</b>` : `${M.num(e.now)} IQD`; };
  function bindMedia(root, rerender) {
    $$("[data-img1]", root).forEach((inp) => (inp.onchange = async () => { try { toast(T("uploading")); const [u] = await upload([...inp.files], inp.dataset.png ? "png" : "img"); if (u) { set(D, inp.dataset.img1, u); markDirty(); rerender(); } } catch (e) { toast(String(e.message), "err"); } }));
    $$("[data-clr]", root).forEach((b) => (b.onclick = () => { set(D, b.dataset.clr, ""); markDirty(); rerender(); }));
    $$("[data-imgs]", root).forEach((inp) => (inp.onchange = async () => { try { toast(T("uploading")); const us = await upload([...inp.files], "img"); const arr = get(D, inp.dataset.imgs) || []; set(D, inp.dataset.imgs, arr.concat(us)); markDirty(); rerender(); } catch (e) { toast(String(e.message), "err"); } }));
    $$("[data-list-path]", root).forEach((box) => {
      const p = box.dataset.listPath, arr = () => get(D, p) || [];
      $$("[data-rmi]", box).forEach((b) => (b.onclick = () => { const a = arr(); a.splice(+b.dataset.rmi, 1); markDirty(); rerender(); }));
      $$("[data-mv]", box).forEach((b) => (b.onclick = () => { const a = arr(), i = +b.dataset.i; if (i > 0) { [a[i - 1], a[i]] = [a[i], a[i - 1]]; markDirty(); rerender(); } }));
      let from = null;
      $$(".thumb[draggable]", box).forEach((t) => { t.ondragstart = () => (from = +t.dataset.i); t.ondragover = (e) => e.preventDefault(); t.ondrop = (e) => { e.preventDefault(); const a = arr(), to = +t.dataset.i; if (from == null || from === to) return; a.splice(to, 0, a.splice(from, 1)[0]); markDirty(); rerender(); }; });
    });
  }
  /* repeating list of objects (figures, points, steps, reels, glossary) */
  function rep(path, label, itemFn, blank, addLabel) {
    const arr = get(D, path) || [];
    return `<div class="rep" data-rep="${path}"><div class="rep-h"><b>${esc(label)}</b><button type="button" class="btn sm" data-add="${path}">${I("plus")}${esc(addLabel || T("add"))}</button></div>
      ${arr.map((it, i) => `<div class="rep-i"><div class="rep-bar"><span>${i + 1}</span><div class="row"><button type="button" class="ib" data-rup="${i}" title="${T("up")}">${I("up")}</button><button type="button" class="ib dan" data-rdel="${i}" title="${T("del")}">${I("trash")}</button></div></div>${itemFn(path + "." + i, it, i)}</div>`).join("")}</div>`;
    }
  function bindRep(root, blanks, rerender) {
    $$("[data-rep]", root).forEach((box) => {
      const p = box.dataset.rep, arr = () => { let a = get(D, p); if (!a) { a = []; set(D, p, a); } return a; };
      $$(`[data-add="${p}"]`, box).forEach((b) => (b.onclick = () => { arr().push(M.clone(blanks[p])); markDirty(); rerender(); }));
      $$(":scope > .rep-i > .rep-bar [data-rdel]", box).forEach((b) => (b.onclick = async () => { if (!(await ask(T("confirm_del")))) return; arr().splice(+b.dataset.rdel, 1); markDirty(); rerender(); }));
      $$(":scope > .rep-i > .rep-bar [data-rup]", box).forEach((b) => (b.onclick = () => { const a = arr(), i = +b.dataset.rup; if (i > 0) { [a[i - 1], a[i]] = [a[i], a[i - 1]]; markDirty(); rerender(); } }));
    });
  }

  /* ---------------- login ---------------- */
  const langSw = () => `<div class="lang-sw">${[["ar", "العربية"], ["en", "English"]].map(([k, l]) => `<button type="button" data-al="${k}" class="${AL === k ? "on" : ""}">${l}</button>`).join("")}</div>`;
  const bindLangSw = (cb) => $$("[data-al]").forEach((b) => (b.onclick = () => { AL = b.dataset.al; M.store.set("mmadmin.lang", AL); applyAL(); cb(); }));
  function loginView() {
    if (GHM() && ghAuth === undefined) { fetch(M.root() + "data/auth.json?t=" + Date.now(), { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null).then((a) => { ghAuth = a && a.data ? a : null; loginView(); }); return; }
    const pwMode = GHM() && ghAuth && !ghTok;
    applyAL();
    $("#app").innerHTML = `<div class="login"><div class="login-art"><div class="row"><img class="lg" src="${esc(src(D.company.logo))}" alt=""><b>${esc(M.L(D.company.name))}</b></div><div><h1>${T("login_t")}</h1><p>${T("login_p")}</p></div>${langSw()}</div>
      <div class="login-form"><form id="lf"><h2>${T("login")}</h2>${pwMode ? `<p class="hint">${T("pw_login_h")}</p>` : GHM() ? `<p class="hint">${T("gh_help")}</p><div class="grid2">${["owner", "repo"].map((k) => `<label class="fld"><span>${T("gh_" + k)}</span><input class="inp" id="gh_${k}" dir="ltr" value="${esc(ghCfg()[k] || "")}" required></label>`).join("")}</div>` : M.api ? "" : `<p class="hint">${T("demo_hint")}</p>`}
        <label class="fld"><span>${pwMode ? T("password") : GHM() ? T("gh_token") : T("password")}</span><input class="inp" type="password" id="pw" autocomplete="${GHM() && !pwMode ? "off" : "current-password"}" required></label>
        ${GHM() && !pwMode ? `<label class="fld"><span>${T("set_pw")}</span><input class="inp" type="password" id="npw" autocomplete="new-password" minlength="8"><small>${T("set_pw_h")}</small></label>` : ""}
        <button class="btn pri big" type="submit">${T("login")}</button>${GHM() && (ghAuth || ghTok) ? `<button type="button" class="btn ghost" id="swMode">${pwMode ? T("use_token") : T("use_pw")}</button>` : ""}<p class="err" id="lerr" role="alert"></p></form></div></div>`;
    $("#pw").focus(); bindLangSw(loginView);
    const swm = $("#swMode"); if (swm) swm.onclick = () => { ghTok = !ghTok; loginView(); };
    $("#lf").onsubmit = async (e) => {
      e.preventDefault(); const pw = $("#pw").value;
      if (pwMode) {
        try {
          const a = ghAuth, tk = await openToken(a, pw), c = Object.assign(ghCfg(), { owner: a.owner, repo: a.repo, branch: a.branch, token: tk });
          const r = await gh("", {}, c); if (!r.ok) throw 0; M.store.set(GHK, c); token = "gh"; M.store.sset("mmadmin.token", token); await ghLoad(); start();
        } catch (err) { $("#lerr").textContent = T("wrong_pw"); }
      } else if (GHM()) {
        const npw = $("#npw").value; if (npw && npw.length < 8) { $("#lerr").textContent = T("pw_short"); return; }
        const c = Object.assign(ghCfg(), { owner: $("#gh_owner").value.trim(), repo: $("#gh_repo").value.trim(), token: pw.trim() });
        try { const r = await gh("", {}, c), j = await r.json().catch(() => ({})); if (!r.ok || !(j.permissions && j.permissions.push)) throw 0; c.branch = j.default_branch || c.branch; M.store.set(GHK, c); token = "gh"; M.store.sset("mmadmin.token", token); if (npw) { try { await sealToken(npw); toast(T("pw_set_ok"), "ok"); } catch (e2) {} } ghTok = false; await ghLoad(); start(); }
        catch (err) { $("#lerr").textContent = T("gh_bad"); }
      } else if (M.api) {
        try { const r = await api("login", { method: "POST", body: JSON.stringify({ password: pw }) }); token = r.token; M.store.sset("mmadmin.token", token); M.mustChange = r.mustChange; start(); }
        catch (err) { $("#lerr").textContent = err.message === "wrong password" ? T("wrong_pw") : err.message; }
      } else if (pw === M.store.get("mmadmin.localpw", "admin")) { token = "local"; M.store.sset("mmadmin.token", token); start(); }
      else $("#lerr").textContent = T("wrong_pw");
    };
  }

  /* ---------------- shell ---------------- */
  const NAV = [["g_main", [["dashboard", "home"], ["products", "box"], ["categories", "grid"], ["inventory", "layers"], ["shop", "tag"]]], ["g_site", [["home", "layout"], ["anatomy", "cube"], ["motion", "spark"], ["pages", "pages"], ["company", "build"], ["orders", "wa"], ["log", "chart"], ["ui", "type"], ["look", "brush"]]], ["g_sys", [["translate", "lang"], ["backup", "save"], ["account", "user"]]]];
  function shell() {
    applyAL();
    $("#app").innerHTML = `<div class="shell"><aside class="side" id="side"><div class="s-brand"><img src="${esc(src(D.company.logo))}" alt=""><div>${esc(M.L(D.company.short))}<small>${T("panel")}</small></div></div>
      <nav>${NAV.map(([g, items]) => `<div class="nav-g">${T(g)}</div>${items.map(([k, ic]) => `<a href="#${k}" data-v="${k}" class="${view === k ? "on" : ""}">${I(ic)}<span>${T(k)}</span>${k === "products" ? `<span class="cnt">${D.products.length}</span>` : ""}</a>`).join("")}`).join("")}</nav>
      <div class="s-foot">${langSw()}<span class="mode ${M.api || GHM() ? "srv" : ""}">${M.api ? "● server" : GHM() ? "● GitHub" : "● preview"}</span></div></aside>
      <div class="main"><header class="top"><button class="ib menu-b" id="menuB">${I("menu")}</button><h1 id="vt"></h1><span class="dirty" id="dirty">${T("unsaved")}</span>
        <a class="btn sm" href="../index.html" target="_blank">${I("ext")}<span class="hide-s">${T("view_site")}</span></a>
        <button class="btn sm" id="saveOnly">${T("save_only")}</button><button class="btn pri" id="saveB" title="Ctrl+S">${I("lang")}${T("save_tr")}<b class="pend" id="pendN" hidden></b></button>
        <button class="ib" id="logout" title="${T("logout")}">${I("x")}</button></header>
        <div class="view" id="view"></div></div></div><div class="drawer" id="drawer" hidden></div>`;
    $$("[data-v]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); view = a.dataset.v; history.replaceState(null, "", "#" + view); $$("[data-v]").forEach((x) => x.classList.toggle("on", x === a)); $("#side").classList.remove("open"); render(); }));
    $("#saveB").onclick = () => save(true); $("#saveOnly").onclick = () => save(false);
    $("#logout").onclick = () => { token = null; M.store.sset("mmadmin.token", ""); loginView(); };
    $("#menuB").onclick = () => $("#side").classList.toggle("open");
    bindLangSw(() => { shell(); render(); });
    if (dirty) $("#dirty").classList.add("on");
    updPend();
  }
  const card = (title, body, extra = "") => `<section class="card"${extra}>${title ? `<h2>${title}</h2>` : ""}${body}</section>`;

  /* ---------------- views ---------------- */
  const V = {};
  V.dashboard = async () => {
    if (M.api) { try { events = await api("events"); } catch (e) { events = []; } }
    const since = Date.now() - 30 * 864e5, recent = events.filter((e) => e.t > since);
    const wa = recent.filter((e) => e.type === "whatsapp"), views = recent.filter((e) => e.type === "view");
    const top = {}; wa.concat(views).forEach((e) => { if (e.id) top[e.id] = (top[e.id] || 0) + (e.type === "whatsapp" ? 3 : 1); });
    const topL = Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const days = [...Array(14)].map((_, i) => { const d0 = new Date(); d0.setHours(0, 0, 0, 0); d0.setDate(d0.getDate() - 13 + i); return { d: d0, n: wa.filter((e) => e.t >= +d0 && e.t < +d0 + 864e5).length }; });
    const mx = Math.max(1, ...days.map((x) => x.n));
    return `${M.api ? "" : `<div class="note">${T("local_note")}</div>`}${M.mustChange ? `<div class="note warn">${T("must_change")}</div>` : ""}
      <p class="muted">${T("welcome")} · ${T("tr_help")}</p>
      <div class="kpis"><div class="kpi"><b>${D.products.filter((p) => p.on !== false).length}</b><span>${T("k_products")}</span></div><div class="kpi"><b>${wa.length}</b><span>${T("k_wa")}</span></div><div class="kpi"><b>${views.length}</b><span>${T("k_views")}</span></div><div class="kpi"><b>${D.products.filter((p) => p.on !== false && effPrice(p).was).length}</b><span>${T("k_sale")}</span></div></div>
      <div class="grid2">${card(T("k_wa"), `<div class="bars">${days.map((x) => `<div title="${x.d.toLocaleDateString()}: ${x.n}"><i style="height:${(x.n / mx) * 100}%"></i><small>${x.d.getDate()}</small></div>`).join("")}</div>`)}
        ${card(T("top"), topL.length ? `<ol class="top-l">${topL.map(([id, n]) => { const p = D.products.find((q) => q.id === id); return `<li><span>${esc(p ? M.plain(p.name.ar) : id)}</span><b>${n}</b></li>`; }).join("")}</ol>` : `<p class="muted">${T("no_data")}</p>`)}</div>
      ${card(T("quick"), `<div class="row wrap"><a class="btn" href="#products" data-go="products">${I("plus")}${T("new_product")}</a><a class="btn" href="#shop" data-go="shop">${I("tag")}${T("shop")}</a><a class="btn" href="#home" data-go="home">${I("layout")}${T("home")}</a><a class="btn" href="#motion" data-go="motion">${I("spark")}${T("motion")}</a><a class="btn" href="#orders" data-go="orders">${I("wa")}${T("orders")}</a><a class="btn" href="../index.html" target="_blank">${I("ext")}${T("view_site")}</a></div>`)}`;
  };
  V.dashboard.after = (root) => $$("[data-go]", root).forEach((a) => (a.onclick = (e) => { e.preventDefault(); $(`[data-v="${a.dataset.go}"]`).click(); if (a.dataset.go === "products") setTimeout(() => $("#newP") && $("#newP").click(), 50); }));

  /* 3D look, rail and stock */
  const PARTS3D = ["lapel", "shoulder", "shirt", "vest", "pocket", "buttons", "flaps", "cuff", "trousers", "vent", "collar"];
  const M3D = { pattern: "plain", lapel: "notch", vest: true, shirt: "#f4f3ef", tie: "#5b1b28", square: "#f4f3ef", buttons: 2, shoes: true, color: "" };
  const prep = (p) => {
    p.m3d = Object.assign({}, M3D, p.m3d || {}); if (!p.m3d.color) p.m3d.color = p.color || "#1f2a48";
    if (p.in3d === undefined) p.in3d = p.cat === "men"; if (p.rail === undefined) p.rail = !!p.cut;
    p.stock = p.stock && typeof p.stock === "object" && !Array.isArray(p.stock) ? p.stock : {};
    return p;
  };
  const sizesP = (p) => (p.sizes && p.sizes.length ? p.sizes : p.cat === "women" ? D.shop.womenSizes : D.shop.sizes) || [];
  const totalP = (p) => sizesP(p).reduce((a, z) => a + (Number(p.stock[z]) || 0), 0);
  function look3d(base, p) {
    const b = base + ".m3d";
    return `<div class="pbox l3d"><div class="l3d-h"><b>${T("look3d")}</b><div class="row wrap">${sw(T("in3d"), base + ".in3d")}${sw(T("on_rail"), base + ".rail")}</div></div>
      <div class="l3d-g"><div class="l3d-f">
        <div class="grid2">${fld(T("pattern"), b + ".pattern", { select: [["plain", T("p_plain")], ["pin", T("p_pin")], ["check", T("p_check")]] })}${fld(T("lapel_t"), b + ".lapel", { select: [["notch", T("l_notch")], ["peak", T("l_peak")]] })}</div>
        <div class="grid2">${fld(T("btn_n"), b + ".buttons", { select: [["1", "1"], ["2", "2"], ["3", "3"]] })}${fld(T("color3d"), b + ".color", { type: "color" })}</div>
        <div class="grid3">${fld(T("shirt_c"), b + ".shirt", { type: "color" })}${fld(T("tie_c"), b + ".tie", { type: "color" })}${fld(T("square_c"), b + ".square", { type: "color" })}</div>
        <div class="row wrap">${sw(T("vest_on"), b + ".vest")}${sw(T("shoes_on"), b + ".shoes")}</div>
      </div><div class="l3d-v"><div class="l3d-box" id="l3dBox"></div><small>${T("preview3d")}</small></div></div></div>`;
  }
  function stockBox(base, p) {
    return `<div class="pbox"><div class="row between wrap"><b>${T("stock")}</b>${sw(T("track"), base + ".track")}</div>
      <div class="stk-grid">${sizesP(p).map((z) => { const n = Number(p.stock[z]) || 0; return `<label class="stk-c${n <= 0 ? " out" : n <= (Number((D.shop.stock || {}).low) || 2) ? " low" : ""}"><span>${esc(z)}</span><input class="inp sm" type="number" min="0" data-num="1" data-path="${base}.stock.${esc(z)}" value="${n}"></label>`; }).join("")}</div>
      <p class="muted">${T("total")}: <b id="stkT">${totalP(p)}</b> ${T("pieces")}</p></div>`;
  }
  let l3d = null, l3dT = 0;
  function preview3d(dr, p) {
    const box = $("#l3dBox", dr); if (!box || !window.WebGLRenderingContext) return;
    const opts = () => Object.assign({}, p.m3d, { color: p.m3d.color || p.color || "#1f2a48", buttons: +p.m3d.buttons || 2 });
    const go = (m) => {
      if (l3d) { l3d.g.destroy(); cancelAnimationFrame(l3d.raf); }
      const g = m.mount(box), st = { g, a: 20, raf: 0 }; l3d = st; g.load(opts());
      const tick = () => { if (!document.body.contains(box)) { g.destroy(); l3d = null; return; } st.a += 0.5; g.set(st.a); g.render(); st.raf = requestAnimationFrame(tick); };
      tick(); st.reload = () => g.load(opts());
    };
    import(new URL("../assets/js/suit3d.js", location.href).href).then(go).catch(() => (box.textContent = "3D"));
  }

  /* inventory */
  let invF = "all";
  V.inventory = () => {
    D.shop.stock = D.shop.stock || { low: 2, showLow: true };
    D.products.forEach(prep);
    const low = Number(D.shop.stock.low) || 2;
    const list = D.products.map((p, i) => ({ p, i })).filter(({ p }) => invF === "all" || p.cat === invF || invF === "c:" + p.group);
    const allSizes = [...new Set(list.flatMap(({ p }) => sizesP(p).map(String)))].sort((a, b) => (+a || 0) - (+b || 0));
    const sum = list.reduce((a, { p }) => a + totalP(p), 0), outs = list.reduce((a, { p }) => a + sizesP(p).filter((z) => (Number(p.stock[z]) || 0) <= 0).length, 0), lows = list.reduce((a, { p }) => a + sizesP(p).filter((z) => { const n = Number(p.stock[z]) || 0; return n > 0 && n <= low; }).length, 0);
    const chips = [["all", T("all_prod")], ["men", T("men")], ["women", T("women")], ...(D.categories || []).map((c) => ["c:" + c.id, catName(c)])];
    return `<div class="note">${T("inv_help")}</div>
      <div class="stats inv-st"><div class="stat"><b>${sum}</b><span>${T("pieces")}</span></div><div class="stat"><b>${list.length}</b><span>${T("products")}</span></div><div class="stat warn"><b>${lows}</b><span>${T("low_n")}</span></div><div class="stat dan"><b>${outs}</b><span>${T("sizes_out")}</span></div></div>
      ${card(T("inventory"), `<div class="seg wrap">${chips.map(([k, l]) => `<button data-invf="${esc(k)}" class="${invF === k ? "on" : ""}">${esc(l)}</button>`).join("")}</div>
        <div class="tbl inv"><table><thead><tr><th>${T("name")}</th><th>${T("track")}</th>${allSizes.map((z) => `<th>${esc(z)}</th>`).join("")}<th>${T("total")}</th><th>${T("set_all")}</th></tr></thead><tbody>
        ${list.map(({ p, i }) => `<tr><td><div class="inv-p"><img src="${esc(src((p.images || [])[0] || ""))}" alt=""><span class="dot" style="background:${esc(p.color || "#999")}"></span><b>${esc(M.plain(p.name.ar || p.name.en))}</b></div></td>
          <td><label class="sw mini"><input type="checkbox" data-path="products.${i}.track" data-bool="1" ${p.track ? "checked" : ""}><i></i></label></td>
          ${allSizes.map((z) => { if (!sizesP(p).map(String).includes(z)) return "<td></td>"; const n = Number(p.stock[z]) || 0; return `<td class="${n <= 0 ? "out" : n <= low ? "low" : ""}"><input class="inp sm" type="number" min="0" data-num="1" data-inv="${i}" data-path="products.${i}.stock.${esc(z)}" value="${n}"></td>`; }).join("")}
          <td><b data-invt="${i}">${totalP(p)}</b></td><td><div class="row"><input class="inp sm w60" type="number" min="0" value="0" data-allv="${i}"><button class="btn sm" data-all="${i}">${T("apply")}</button></div></td></tr>`).join("")}
        </tbody></table></div>`)}
      ${card(T("inv_sum"), `<div class="grid2">${fld(T("low_at"), "shop.stock.low", { num: true, min: 1 })}<div class="row">${sw(T("show_low"), "shop.stock.showLow")}</div></div>`)}`;
  };
  V.inventory.after = (root) => {
    $$("[data-invf]", root).forEach((b) => (b.onclick = () => { invF = b.dataset.invf; render(); }));
    $$("[data-inv]", root).forEach((el) => el.addEventListener("change", () => {
      const i = +el.dataset.inv, p = D.products[i], n = Number(el.value) || 0, low = Number(D.shop.stock.low) || 2;
      el.parentElement.className = n <= 0 ? "out" : n <= low ? "low" : ""; $(`[data-invt="${i}"]`, root).textContent = totalP(p);
    }));
    $$("[data-all]", root).forEach((b) => (b.onclick = () => { const i = +b.dataset.all, p = D.products[i], v = Math.max(0, Number($(`[data-allv="${i}"]`, root).value) || 0); sizesP(p).forEach((z) => (p.stock[z] = v)); p.track = true; markDirty(); render(); }));
    $$("[data-path='shop.stock.low']", root).forEach((el) => el.addEventListener("change", () => render()));
  };

  /* suit anatomy (3D page) */
  V.anatomy = () => {
    const A = D.anatomy = D.anatomy || { on: true, parts: [] };
    ["eyebrow", "title", "sub", "partsTitle", "ctaTitle", "ctaBtn"].forEach((k) => { if (!A[k]) A[k] = ml0(); });
    A.parts = A.parts || []; A.parts.forEach((x) => { x.name = x.name || ml0(); x.text = x.text || ml0(); if (x.on === undefined) x.on = true; });
    D.products.forEach(prep);
    const men = D.products.map((p, i) => ({ p, i })).filter(({ p }) => p.cat === "men");
    return `<div class="note">${T("ana_help")}</div>
      ${card(T("ana_page"), `<div class="row wrap">${sw(T("on"), "anatomy.on")}${sw(T("rail_on"), "anatomy.rail")}<a class="btn sm" target="_blank" href="../suit.html">${I("ext")}${T("open_p")}</a></div>
        <div class="grid2">${fld(T("speed3d"), "anatomy.speed", { num: true, min: 6, step: 1 })}${fld(T("exposure"), "anatomy.exposure", { num: true, min: 0.6, step: 0.05 })}</div>
        ${ml(T("eyebrow"), "anatomy.eyebrow")}${ml(T("title"), "anatomy.title", { help: T("hl_help") })}${ml(T("sub"), "anatomy.sub", { area: true })}${ml(T("parts_t"), "anatomy.partsTitle")}${ml(T("cta_t"), "anatomy.ctaTitle", { help: T("hl_help") })}${ml(T("cta_b"), "anatomy.ctaBtn")}`)}
      ${card(T("look3d"), `<div class="inv-3d">${men.map(({ p, i }) => `<div class="i3"><span class="dot" style="background:${esc(p.m3d.color || p.color || "#999")}"></span><b>${esc(M.plain(p.name.ar || p.name.en))}</b>${sw(T("in3d"), "products." + i + ".in3d")}${sw(T("on_rail"), "products." + i + ".rail")}<button class="btn sm" data-pedit3="${i}">${I("cube")}${T("look3d")}</button></div>`).join("")}</div><p class="muted">${T("rail_help")}</p>`)}
      ${card(T("parts"), rep("anatomy.parts", T("parts"), (p) => `<div class="grid2">${fld(T("part_at"), p + ".id", { select: PARTS3D.map((k) => [k, T("pt_" + k)]) })}<div class="row">${sw(T("on"), p + ".on")}</div></div>${ml(T("name"), p + ".name")}${ml(T("desc"), p + ".text", { area: true, rows: 2 })}`, null, T("new_part")))}`;
  };
  V.anatomy.after = (root) => { $$("[data-pedit3]", root).forEach((b) => (b.onclick = () => editProduct(+b.dataset.pedit3))); };

  /* categories */
  const catName = (c) => M.plain((c.name && (c.name.ar || c.name.en)) || "") || c.id;
  const catsFor = (g) => (D.categories || []).filter((c) => c.gender === g);
  V.categories = () => {
    D.categories = D.categories || [];
    D.categories.forEach((c) => { if (!c.id) c.id = "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); c.name = c.name || ml0(); c.sub = c.sub || ml0(); });
    const n = (c) => D.products.filter((p) => p.group === c.id && p.cat === c.gender).length;
    return `<div class="note">${T("cats_help")}</div>${card(T("categories"), rep("categories", T("category"), (p, c) => `<div class="grid2">${fld(T("gender"), p + ".gender", { select: [["men", T("men")], ["women", T("women")]] })}<div class="row wrap">${sw(T("on"), p + ".on")}<span class="chip">${n(c)} ${T("cat_count")}</span><a class="btn sm" target="_blank" href="../shop.html#${esc(c.gender)}/${encodeURIComponent(c.id)}">${I("ext")}${T("open_p")}</a></div></div>
      ${ml(T("name"), p + ".name")}${ml(T("cat_sub"), p + ".sub")}${imgOne(p + ".cover", { label: T("cover") })}`, null, T("new_cat")))}`;
  };

  /* products */
  let pf = "all";
  const psel = new Set();
  let bulkPct = 10;
  V.products = () => {
    const list = D.products.map((p, i) => ({ p, i })).filter(({ p }) => pf === "all" || p.cat === pf || (pf === "sale" && effPrice(p).was) || (pf.startsWith("c:") && p.group === pf.slice(2)));
    const cnt = (k) => (k === "all" ? D.products.length : k === "sale" ? D.products.filter((p) => effPrice(p).was).length : k.startsWith("c:") ? D.products.filter((p) => p.group === k.slice(2)).length : D.products.filter((p) => p.cat === k).length);
    const cOpts = (D.categories || []).map((c) => [c.id, `${catName(c)} · ${T(c.gender)}`]);
    return `<div class="row between wrap"><div class="seg">${[["all", T("all")], ["men", T("men")], ["women", T("women")], ["sale", T("k_sale")], ...(D.categories || []).map((c) => ["c:" + c.id, catName(c)])].map(([k, l]) => `<button data-pf="${k}" class="${pf === k ? "on" : ""}">${l} <small>${cnt(k)}</small></button>`).join("")}</div><button class="btn pri" id="newP">${I("plus")}${T("new_product")}</button></div>
      <section class="card bulk"><div class="row wrap"><b>${I("tag")} ${T("bulk")}</b><span class="muted" id="selN">${psel.size ? psel.size + " " + T("selected") : ""}</span></div><p class="muted">${T("bulk_h")}</p>
        <div class="row wrap"><label class="sel-all"><input type="checkbox" id="selAll"> ${T("sel_all")}</label><label class="pct"><input class="inp sm" type="number" id="bulkPct" min="1" max="90" value="${bulkPct}"><span>%</span></label>
          <button class="btn sm pri" id="bApply">${T("apply_sale")}</button><button class="btn sm" id="bClear">${T("clear_sale")}</button><button class="btn sm" id="bHide">${T("hide_p")}</button><button class="btn sm" id="bShow">${T("show_p")}</button><button class="btn sm dan" id="bDel">${I("trash")}${T("del_sel")}</button></div>
        ${cOpts.length ? `<div class="row wrap"><span class="muted">${T("move_to")}</span><select class="inp sm" id="bCat"><option value="">${T("no_cat")}</option>${cOpts.map(([k, l]) => `<option value="${esc(k)}">${esc(l)}</option>`).join("")}</select><button class="btn sm" id="bMove">${I("grid")}${T("move_to")}</button></div>` : ""}</section>
      <div class="plist">${list.map(({ p, i }) => `<div class="prow${p.on === false ? " off" : ""}"><input type="checkbox" class="pchk" data-psel="${esc(p.id)}" ${psel.has(p.id) ? "checked" : ""} aria-label="select"><img src="${esc(src((p.images || [])[0] || ""))}" alt="">
        <div class="pr-i"><b>${esc(M.plain(p.name.ar || p.name.en))}</b><small>${esc(p.name.en || "")} · ${esc(p.name.ckb || "")}</small>
          <div class="chips"><span class="chip">${T(p.cat)}</span><span class="chip price-c" data-pp="${i}">${priceTxt(p)}</span>${p.featured !== false ? `<span class="chip gold">${I("star")}360°</span>` : ""}${p.on === false ? `<span class="chip">${T("hidden")}</span>` : ""}${p.soldOut ? `<span class="chip red">${T("sold_out")}</span>` : ""}<span class="cdot" style="background:${esc(p.color || "#ccc")}"></span></div></div>
        <div class="qp"><label><span>${T("price_s")}</span><input class="inp sm" type="number" step="250" min="0" data-num="1" data-path="products.${i}.price" data-qpi="${i}" value="${+p.price || 0}"></label><label><span>${T("sale_s")}</span><input class="inp sm" type="number" step="250" min="0" data-num="1" data-path="products.${i}.salePrice" data-qpi="${i}" value="${+p.salePrice || 0}"></label>
          <div class="qsw">${sw(T("visible"), `products.${i}.on`)}${sw(T("hide_p"), `products.${i}.hidePrice`)}${sw(T("sold_out"), `products.${i}.soldOut`)}</div></div>
        <div class="row acts"><button class="ib" data-pup="${i}" title="${T("up")}">${I("up")}</button><button class="ib" data-pdup="${i}" title="${T("dup")}">${I("copy")}</button><button class="ib dan" data-pdel="${i}" title="${T("del")}">${I("trash")}</button><button class="btn sm" data-pedit="${i}">${I("pen")}${T("edit")}</button></div></div>`).join("") || `<p class="muted">${T("no_data")}</p>`}</div>`;
  };
  V.products.after = (root) => {
    const shown = () => D.products.filter((p) => pf === "all" || p.cat === pf || (pf === "sale" && effPrice(p).was));
    const targets = () => (psel.size ? D.products.filter((p) => psel.has(p.id)) : shown());
    const done = (n) => { markDirty(); render(); toast(`${T("applied")} ${n}`, "ok"); };
    $$("[data-pf]", root).forEach((b) => (b.onclick = () => { pf = b.dataset.pf; render(); }));
    $("#newP", root).onclick = () => { const p = { id: uid("p"), cat: pf === "women" ? "women" : "men", on: true, featured: pf !== "women", price: 49000, salePrice: 0, hidePrice: false, soldOut: false, color: "#1f2a48", name: ml0(), desc: ml0(), badge: ml0(), images: [], sizes: [] }; D.products.unshift(p); markDirty(); render(); editProduct(0); };
    $$("[data-pedit]", root).forEach((b) => (b.onclick = () => editProduct(+b.dataset.pedit)));
    $$("[data-pdel]", root).forEach((b) => (b.onclick = async () => { if (!(await ask(T("confirm_del")))) return; psel.delete(D.products[+b.dataset.pdel].id); D.products.splice(+b.dataset.pdel, 1); markDirty(); render(); }));
    $$("[data-pdup]", root).forEach((b) => (b.onclick = () => { const c = M.clone(D.products[+b.dataset.pdup]); c.id = uid("p"); D.products.splice(+b.dataset.pdup + 1, 0, c); markDirty(); render(); }));
    $$("[data-pup]", root).forEach((b) => (b.onclick = () => { const i = +b.dataset.pup; if (i > 0) { [D.products[i - 1], D.products[i]] = [D.products[i], D.products[i - 1]]; markDirty(); render(); } }));
    /* live price chip while typing; the rest refreshes on change */
    $$("[data-qpi]", root).forEach((inp) => { inp.addEventListener("input", () => { const c = $(`[data-pp="${inp.dataset.qpi}"]`, root); if (c) c.innerHTML = priceTxt(D.products[+inp.dataset.qpi]); }); });
    $$(".qsw [data-path]", root).forEach((inp) => inp.addEventListener("change", () => render()));
    const selN = () => { $("#selN", root).textContent = psel.size ? psel.size + " " + T("selected") : ""; };
    $$("[data-psel]", root).forEach((c) => (c.onchange = () => { c.checked ? psel.add(c.dataset.psel) : psel.delete(c.dataset.psel); selN(); }));
    $("#selAll", root).onchange = (e) => { shown().forEach((p) => (e.target.checked ? psel.add(p.id) : psel.delete(p.id))); render(); };
    $("#bApply", root).onclick = () => { const pct = Math.min(90, Math.max(1, +$("#bulkPct", root).value || 0)); bulkPct = pct; const ts = targets().filter((p) => +p.price > 0); ts.forEach((p) => (p.salePrice = r250(p.price * (1 - pct / 100)))); done(ts.length); };
    $("#bClear", root).onclick = () => { const ts = targets(); ts.forEach((p) => (p.salePrice = 0)); done(ts.length); };
    const bm = $("#bMove", root); if (bm) bm.onclick = () => { const v = $("#bCat", root).value, c = (D.categories || []).find((x) => x.id === v), ts = targets(); ts.forEach((p) => { p.group = v; if (c) p.cat = c.gender; }); done(ts.length); };
    $("#bHide", root).onclick = () => { const ts = targets(); ts.forEach((p) => (p.hidePrice = true)); done(ts.length); };
    $("#bShow", root).onclick = () => { const ts = targets(); ts.forEach((p) => (p.hidePrice = false)); done(ts.length); };
    $("#bDel", root).onclick = async () => { if (!psel.size) { toast(T("bulk_h"), "err"); return; } if (!(await ask(`${T("confirm_del")} (${psel.size})`))) return; D.products = D.products.filter((p) => !psel.has(p.id)); psel.clear(); markDirty(); render(); };
  };
  function editProduct(i) {
    const base = "products." + i, p = D.products[i];
    const dr = $("#drawer"); dr.hidden = false;
    const prev = () => { const e = effPrice(p); return `<span>${T("shown_price")}:</span> <b>${priceTxt(p)}</b>${e.global ? ` <small class="muted">(${T("g_sale")})</small>` : ""}`; };
    const draw = () => {
      p.details = p.details || {}; ["material", "care", "fit", "origin"].forEach((k) => { if (!p.details[k]) p.details[k] = ml0(); }); prep(p);
      dr.innerHTML = `<div class="dr-bg" data-dclose></div><div class="dr-box"><div class="dr-h"><h2>${esc(M.plain(p.name.ar || p.name.en) || T("new_product"))}</h2><a class="btn sm" target="_blank" href="../shop.html#p-${esc(p.id)}">${I("ext")}${T("open_p")}</a><button class="ib" data-dclose>${I("x")}</button></div>
        <div class="dr-body">
          <div class="row wrap">${sw(T("on"), base + ".on")}${sw(T("featured"), base + ".featured")}</div>
          ${ml(T("name"), base + ".name")}
          ${ml(T("desc"), base + ".desc", { area: true, rows: 3 })}
          ${(() => { const cs = catsFor(p.cat); if (p.group && !cs.some((c) => c.id === p.group)) p.group = ""; return `<div class="grid2">${fld(T("gender"), base + ".cat", { select: [["men", T("men")], ["women", T("women")]] })}${fld(T("category"), base + ".group", { select: [["", T("no_cat")], ...cs.map((c) => [c.id, catName(c)])] })}</div>`; })()}
          <div class="pbox"><div class="grid2">${fld(T("price"), base + ".price", { num: true, step: 250, min: 0 })}${fld(T("sale_price"), base + ".salePrice", { num: true, step: 250, min: 0 })}</div>
            <div class="row wrap">${sw(T("hide_price"), base + ".hidePrice")}${sw(T("sold_out"), base + ".soldOut")}</div><p class="pprev" id="pPrev">${prev()}</p></div>
          <div class="grid2">${fld(T("color"), base + ".color", { type: "color" })}${fld(T("sizes"), base + ".sizes", { list: true, ph: (p.cat === "women" ? D.shop.womenSizes : D.shop.sizes).join(", ") })}</div>
          ${ml(T("badge"), base + ".badge")}
          ${imgList(base + ".images", T("images"))}
          <div class="grid2">${imgOne(base + ".cut", { label: T("cut_img"), png: true })}${imgOne(base + ".back", { label: T("back_img"), png: true })}</div><p class="muted">${T("back_h")}</p>
          ${stockBox(base, p)}
          ${look3d(base, p)}
          <div class="pbox"><b>${T("details")}</b>${["material", "care", "fit", "origin"].map((k) => ml(T("d_" + k), base + ".details." + k, { area: true, rows: 2 })).join("")}</div>
        </div><div class="dr-f"><button class="btn pri" data-dclose>${T("done")}</button></div></div>`;
      bind(dr, (path) => { if (/\.(cat|sizes)$/.test(path)) draw(); else if (/\.(price|salePrice|hidePrice|soldOut)$/.test(path)) $("#pPrev", dr).innerHTML = prev(); else if (/\.stock\./.test(path)) { const t = $("#stkT", dr); if (t) t.textContent = totalP(p); } else if (/\.(m3d\.|color$)/.test(path) && l3d && l3d.reload) { clearTimeout(l3dT); l3dT = setTimeout(() => l3d && l3d.reload(), 120); } }); bindMedia(dr, draw);
      preview3d(dr, p);
      $$("[data-dclose]", dr).forEach((b) => (b.onclick = closeDrawer));
    };
    draw();
  }
  function closeDrawer() { const d = $("#drawer"); if (d && !d.hidden) { d.hidden = true; d.innerHTML = ""; if (view === "products") render(); } }

  /* store & prices */
  V.shop = () => {
    const vis = D.products.filter((p) => p.on !== false);
    return `<div class="note">${T("no_pay")}</div>
      ${card(T("g_sale"), `${swh(T("g_sale_on"), T("g_sale_h"), "shop.sale.on")}<div class="grid2">${fld(T("pct"), "shop.sale.percent", { num: true, min: 1 })}<div></div></div>${ml(T("sale_label"), "shop.sale.label")}`)}
      ${card(T("prices_tbl"), `<div class="tbl"><table><thead><tr><th>${T("name")}</th><th>${T("price_s")}</th><th>${T("sale_s")}</th><th>${T("shown_price")}</th></tr></thead><tbody>${vis.map((p) => { const i = D.products.indexOf(p); return `<tr><td>${esc(M.plain(p.name.ar || p.name.en))}</td><td><input class="inp sm" type="number" step="250" min="0" data-num="1" data-path="products.${i}.price" value="${+p.price || 0}"></td><td><input class="inp sm" type="number" step="250" min="0" data-num="1" data-path="products.${i}.salePrice" value="${+p.salePrice || 0}"></td><td class="pp">${priceTxt(p)}</td></tr>`; }).join("")}</tbody></table></div><div class="row"><a class="btn sm" href="#products" id="goP">${I("box")}${T("go_products")}</a></div>`)}
      ${card(T("shop_page"), `${ml(T("title"), "shop.title", { help: T("hl_help") })}${ml(T("sub"), "shop.sub", { area: true })}`)}
      ${card(T("orders"), `<div class="grid2">${fld(T("delivery"), "shop.delivery", { num: true, step: 250, min: 0 })}${ml(T("currency"), "shop.currency")}</div>${ml(T("delivery_note"), "shop.deliveryNote")}
        <div class="grid2">${fld(T("men_sizes"), "shop.sizes", { list: true })}${fld(T("women_sizes"), "shop.womenSizes", { list: true })}</div><div class="row wrap">${sw(T("show_prices"), "look.showPrices")}</div>`)}`;
  };
  V.shop.after = (root) => {
    $("#goP", root).onclick = (e) => { e.preventDefault(); $('[data-v="products"]').click(); };
    $$("[data-path^='products.'], [data-path^='shop.sale']", root).forEach((el) => el.addEventListener("change", () => render()));
  };

  /* animations */
  const MO_G = [["m_hero", ["heroZoom", "heroBody", "heroText", "heroAuto"]], ["m_general", ["intro", "reveal", "statement"]], ["m_story", ["story", "storyGrade"]], ["m_ring", ["ring", "ringSpin"]], ["m_rail", ["railSwing"]], ["m_shop", ["shelfGlow", "spotlight", "slideOrder"]], ["m_steps", ["stack"]], ["m_doors", ["doors"]]];
  V.motion = () => MO_G.map(([g, ks]) => card(T(g), `<div class="mo-grid">${ks.map((k) => swh(T("mo_" + k), T("mo_" + k + "_h"), "motion." + k)).join("")}</div>${g === "m_story" ? `<label class="fld range"><span>${T("mo_storyLength")} · <b id="slV">${+D.motion.storyLength || 110}</b></span><input type="range" min="60" max="200" step="10" data-num="1" data-path="motion.storyLength" value="${+D.motion.storyLength || 110}"><small>${T("mo_storyLength_h")}</small></label>` : ""}`)).join("");
  V.motion.after = (root) => { const r = $("[data-path='motion.storyLength']", root); if (r) r.addEventListener("input", () => ($("#slV", root).textContent = r.value)); };

  /* home page */
  const SEC = ["statement", "teaser", "shelf", "story", "steps", "cta", "contact", "rail", "doors"];
  let chSel = 1;
  V.home = () => {
    const H = "home", order = (D.home.order || SEC).filter((k) => SEC.includes(k)).concat(SEC.filter((k) => !(D.home.order || []).includes(k)));
    D.home.order = order;
    const st = D.home.story || (D.home.story = { image: "", chapters: [] });
    const hh = D.home.hero || (D.home.hero = { interval: 7, slides: [] });
    hh.slides = (hh.slides || []).map((x) => (typeof x === "string" ? Object.assign(M.clone(BLANK["home.hero.slides"]), { bg: x }) : x));
    D.home.rail = D.home.rail || { title: ml0(), sub: ml0(), marquee: ml0() };
    D.home.teaser = D.home.teaser || { eyebrow: ml0(), title: ml0(), sub: ml0(), btn: ml0(), image: "" };
    const tones = [["1", T("tone_blue")], ["0.5", T("tone_mid")], ["0", T("tone_real")]];
    return `<div class="note">${T("tr_help")}</div>
      ${card(T("sec_order"), `<div class="ord">${order.map((k, i) => `<div class="ord-i"><span class="n">${i + 1}</span>${sw(T("s_" + k), `home.sections.${k}`)}<div class="row"><button type="button" class="ib" data-ord="${i}" data-d="-1" title="${T("up")}">${I("up")}</button><button type="button" class="ib" data-ord="${i}" data-d="1" title="${T("down")}">${I("down")}</button></div></div>`).join("")}</div>`)}
      ${card(T("teaser_home"), `${ml(T("eyebrow"), H + ".teaser.eyebrow")}${ml(T("title"), H + ".teaser.title", { help: T("hl_help") })}${ml(T("sub"), H + ".teaser.sub", { area: true })}${ml(T("btn_txt"), H + ".teaser.btn")}${imgOne(H + ".teaser.image", { label: T("cover") })}<div class="grid2">${fld(T("shelf_n"), H + ".shelf.count", { num: true, min: 1 })}<div></div></div>`)}
      ${card(T("hero_sl"), `<p class="muted">${T("hero_help")}</p>${fld(T("interval"), H + ".hero.interval", { num: true, min: 3, step: 1 })}
        ${rep(H + ".hero.slides", T("slide"), (p) => `<div class="grid2">${imgOne(p + ".image", { label: T("slide_fig"), png: true })}${imgOne(p + ".bg", { label: T("slide_bg") })}</div>
          ${ml(T("eyebrow"), p + ".eyebrow")}${ml(T("title"), p + ".title", { area: true, help: T("hl_help") })}${ml(T("text"), p + ".text", { area: true })}
          <div class="grid2">${ml(T("btn1"), p + ".btn")}${fld(T("link1"), p + ".link", { dir: "ltr", help: T("link_wa_h") })}</div>
          <div class="grid2">${ml(T("btn2"), p + ".btn2")}${fld(T("link2"), p + ".link2", { dir: "ltr", help: T("link_wa_h") })}</div>`, null, T("new_slide"))}`)}
      ${card(T("statement"), `${ml(T("statement"), H + ".statement", { area: true, help: T("hl_help") })}${rep(H + ".figures", T("figures"), (p) => `<div class="grid-f">${fld(T("value"), p + ".value", { dir: "ltr" })}${ml(T("label"), p + ".label")}</div>`, null, T("new_fig"))}`)}
      ${card(T("story"), `${imgOne(H + ".story.image")}<p class="muted">${T("story_h")}</p>
        <div class="anat-ed" id="stEd"><img src="${esc(src(st.image))}" alt="">${st.chapters.map((c, i) => c.type === "zoom" ? `<button type="button" class="ap${i === chSel ? " on" : ""}" data-ch="${i}" style="left:${+c.x}%;top:${+c.y}%">${i + 1}</button>` : "").join("")}${st.chapters[chSel] && st.chapters[chSel].type === "zoom" ? `<i class="zf" style="left:${+st.chapters[chSel].x}%;top:${+st.chapters[chSel].y}%;width:${100 / Math.max(1, +st.chapters[chSel].zoom || 1)}%;height:${100 / Math.max(1, +st.chapters[chSel].zoom || 1)}%"></i>` : ""}</div>
        ${rep(H + ".story.chapters", T("chapter"), (p, c, i) => `<div class="grid3">${fld(T("ch_type"), p + ".type", { select: [["title", T("t_title")], ["zoom", T("t_zoom")], ["lineup", T("t_lineup")], ["end", T("t_end")]] })}${fld(T("tone"), p + ".tone", { select: tones })}${c.type === "zoom" ? fld(T("zoom"), p + ".zoom", { num: true, step: 0.1, min: 1 }) : "<div></div>"}</div>
          ${c.type === "zoom" ? `<div class="row wrap"><div class="grid2 sm">${fld("X %", p + ".x", { num: true, step: 0.5 })}${fld("Y %", p + ".y", { num: true, step: 0.5 })}</div><button type="button" class="btn sm${i === chSel ? " pri" : ""}" data-chsel="${i}">${I("pin")}${T("place")} ${i + 1}</button></div>` : ""}
          ${ml(T("eyebrow"), p + ".eyebrow")}${ml(T("title"), p + ".title", { area: true, help: T("hl_help") })}${c.type !== "lineup" ? ml(T("text"), p + ".text", { area: true }) : ""}${c.type === "zoom" ? ml(T("spec"), p + ".spec") : ""}`, null, T("new_ch"))}`)}
      ${card(T("carousel"), `<p class="muted">${T("car_help")}</p>${ml(T("title"), H + ".carousel.title", { help: T("hl_help") })}${ml(T("sub"), H + ".carousel.sub", { area: true })}${fld(T("speed360"), H + ".carousel.speed", { num: true, min: 4, step: 1 })}`)}
      ${card(T("rail"), `<p class="muted">${T("rail_help")}</p>${ml(T("marquee"), H + ".rail.marquee")}${ml(T("title"), H + ".rail.title", { help: T("hl_help") })}${ml(T("sub"), H + ".rail.sub", { area: true })}`)}
      ${card(T("doors"), `${ml(T("title"), H + ".doors.title", { help: T("hl_help") })}${ml(T("sub"), H + ".doors.sub")}${rep(H + ".doors.items", T("door"), (p) => `${ml(T("label"), p + ".label")}<div class="grid2">${fld(T("door_color"), p + ".color", { type: "color" })}${fld(T("link"), p + ".link", { dir: "ltr", help: T("link_h") })}</div>${imgOne(p + ".image", { label: T("door_img") })}`, null, T("new_door"))}`)}
      ${card(T("shelf"), `${ml(T("title"), H + ".shelf.title", { help: T("hl_help") })}${ml(T("sub"), H + ".shelf.sub")}`)}
      ${card(T("steps"), `${ml(T("title"), H + ".steps.title", { help: T("hl_help") })}${rep(H + ".steps.items", T("steps"), (p) => `${imgOne(p + ".image", { label: T("step_img") })}${ml(T("title"), p + ".title")}${ml(T("text"), p + ".text", { area: true })}`, null, T("new_step"))}`)}
      ${card(T("cta"), `${imgOne(H + ".cta.image")}${ml(T("title"), H + ".cta.title", { help: T("hl_help") })}${ml(T("text"), H + ".cta.text", { area: true })}`)}`;
  };
  const BLANK = {
    "home.figures": { value: "", label: ml0() },
    categories: { id: "", gender: "men", on: true, cover: "", name: ml0(), sub: ml0() },
    "anatomy.parts": { id: "lapel", on: true, name: ml0(), text: ml0() },
    "home.hero.slides": { image: "", bg: "", eyebrow: ml0(), title: ml0(), text: ml0(), btn: ml0(), link: "shop.html", btn2: ml0(), link2: "wa" },
    "home.story.chapters": { type: "zoom", x: 50, y: 40, zoom: 2, tone: 1, eyebrow: ml0(), title: ml0(), text: ml0(), spec: ml0() },
    "home.doors.items": { label: ml0(), color: "#1d3c8f", image: "", link: "shop.html" },
    "home.steps.items": { image: "", title: ml0(), text: ml0() }, "translate.glossary": { ar: "", en: "", ckb: "" }
  };
  V.home.after = (root) => {
    $$("[data-ord]", root).forEach((b) => (b.onclick = () => { const a = D.home.order, i = +b.dataset.ord, j = i + +b.dataset.d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; markDirty(); render(); }));
    $$("[data-path$='.type'], [data-path$='.zoom'], [data-path$='.x'], [data-path$='.y']", root).forEach((el) => { if (/story\.chapters/.test(el.dataset.path)) el.addEventListener("change", () => render()); });
    const ed = $("#stEd", root);
    if (ed) ed.onclick = (e) => {
      const dot = e.target.closest("[data-ch]"); if (dot) { chSel = +dot.dataset.ch; render(); return; }
      const c = D.home.story.chapters[chSel]; if (!c || c.type !== "zoom") return;
      const r = ed.getBoundingClientRect();
      c.x = Math.round(((e.clientX - r.left) / r.width) * 200) / 2; c.y = Math.round(((e.clientY - r.top) / r.height) * 200) / 2;
      markDirty(); render();
    };
    $$("[data-chsel]", root).forEach((b) => (b.onclick = () => { chSel = +b.dataset.chsel; render(); setTimeout(() => $("#stEd") && $("#stEd").scrollIntoView({ behavior: "smooth", block: "center" }), 30); }));
  };

  V.pages = () => ["men", "women"].map((k) => card(T(k), `${sw(T("page_on"), `pages.${k}.on`)}${imgOne(`pages.${k}.banner`, { label: T("banner") })}${ml(T("title"), `pages.${k}.title`, { help: T("hl_help") })}${ml(T("sub"), `pages.${k}.sub`, { area: true })}${k === "women" || D.pages[k].empty ? ml(T("empty_t"), `pages.${k}.empty`, { area: true }) : ""}`)).join("");

  V.company = () => card(T("company"), `<div class="grid2">${imgOne("company.logo", { label: T("logo"), round: true })}<div></div></div>
      ${ml(T("c_name"), "company.name")}${ml(T("c_short"), "company.short")}${ml(T("tagline"), "company.tagline")}
      <div class="grid2">${fld(T("phone"), "company.phone", { dir: "ltr" })}${fld(T("wa_num"), "company.whatsapp", { dir: "ltr", help: T("wa_help") })}</div>
      <div class="grid3">${fld(T("insta"), "company.instagram", { dir: "ltr" })}${fld(T("fb"), "company.facebook", { dir: "ltr" })}${fld(T("tiktok"), "company.tiktok", { dir: "ltr" })}</div>
      ${ml(T("address"), "company.address")}${ml(T("hours"), "company.hours")}
      <div class="grid-map">${fld(T("map_url"), "company.mapUrl", { dir: "ltr", help: T("map_help") })}<button class="btn sm" id="extract">${T("extract")}</button>${fld(T("lat"), "company.lat", { dir: "ltr" })}${fld(T("lng"), "company.lng", { dir: "ltr" })}</div>`);
  V.company.after = (root) => ($("#extract", root).onclick = () => { const m = /(-?\d{1,2}\.\d+)\s*(?:,|%2C)\s*(-?\d{1,3}\.\d+)/i.exec(D.company.mapUrl || ""); if (m) { D.company.lat = m[1]; D.company.lng = m[2]; markDirty(); render(); toast("✓", "ok"); } else toast("?", "err"); });

  V.orders = () => `<div class="note">${T("no_pay")}</div>
    ${card(T("orders"), `<div class="grid2">${fld(T("wa_num"), "company.whatsapp", { dir: "ltr", help: T("wa_help") })}<div class="fld"><span>&nbsp;</span><button class="btn" id="waTest">${I("wa")}${T("test")}</button></div></div>
      <div class="row wrap">${sw(T("track"), "whatsapp.track")}</div>`)}
    ${card(T("tpl"), `<p class="muted">${T("vars")} <code>{company} {product} {size} {qty} {price} {delivery} {total} {link}</code></p>${ml(T("tpl"), "whatsapp.template", { area: true, rows: 7 })}${ml(T("cart_intro"), "whatsapp.cartIntro")}`)}`;
  V.orders.after = (root) => ($("#waTest", root).onclick = () => { M.data = D; M.lang = "ar"; const p = D.products[0]; if (p) window.open(M.waLink(M.productText(p, (D.shop.sizes || [])[0] || "-", 1)), "_blank", "noopener"); });

  V.log = async () => {
    if (M.api) { try { events = await api("events"); } catch (e) { events = []; } }
    const rows = events.filter((e) => e.type === "whatsapp").slice(-400).reverse();
    return card(T("log"), `<div class="row end"><button class="btn sm" id="csv">${T("csv")}</button></div><div class="tbl"><table><thead><tr><th>${T("when")}</th><th>${T("what")}</th><th>${T("src")}</th><th>${T("lang")}</th></tr></thead><tbody>${rows.map((e) => { const p = D.products.find((q) => q.id === e.id); return `<tr><td>${new Date(e.t).toLocaleString()}</td><td>${esc(p ? M.plain(p.name.ar) : e.n ? e.n + " ×" : "-")}</td><td>${esc(e.src || "")}</td><td>${esc(e.lang || "")}</td></tr>`; }).join("") || `<tr><td colspan="4" class="muted">${T("no_data")}</td></tr>`}</tbody></table></div>`);
  };
  V.log.after = (root) => ($("#csv", root).onclick = () => { const rows = [["time", "product", "source", "lang"]].concat(events.filter((e) => e.type === "whatsapp").map((e) => [new Date(e.t).toISOString(), e.id || "", e.src || "", e.lang || ""])); const b = new Blob(["\ufeff" + rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n")], { type: "text/csv" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "whatsapp-orders.csv"; a.click(); });

  let uiq = "";
  V.ui = () => {
    const keys = Object.keys(M.UI.ar).filter((k) => !uiq || [k, M.UI.ar[k], M.UI.en[k], M.UI.ckb[k]].join(" ").toLowerCase().includes(uiq.toLowerCase()));
    return `<div class="note">${T("ui_help")}</div><div class="row"><input class="inp" id="uiq" placeholder="${T("search")}" value="${esc(uiq)}"></div>
      <div class="ui-list">${keys.map((k) => `<div class="ui-r"><code>${k}</code>${LANGS.map((l) => `<input class="inp" data-ui="${l}.${k}" dir="${l === "en" ? "ltr" : "rtl"}" placeholder="${esc(M.UI[l][k])}" value="${esc((D.ui[l] || {})[k] || "")}">`).join("")}</div>`).join("")}</div>`;
  };
  V.ui.after = (root) => {
    const q = $("#uiq", root); q.oninput = () => { uiq = q.value; const pos = q.selectionStart; render(); const n = $("#uiq"); n.focus(); n.setSelectionRange(pos, pos); };
    $$("[data-ui]", root).forEach((el) => (el.oninput = () => { const [l, k] = el.dataset.ui.split("."); D.ui[l] = D.ui[l] || {}; if (el.value) D.ui[l][k] = el.value; else delete D.ui[l][k]; markDirty(); }));
  };

  V.look = () => card(T("look"), `${fld(T("def_lang"), "look.defaultLang", { select: [["ar", "العربية"], ["en", "English"], ["ckb", "کوردی"]] })}${ml(T("intro_text"), "look.introText")}<p class="muted">${T("mo_intro")} → ${T("motion")}</p>${sw(T("show_prices"), "look.showPrices")}`);

  V.translate = () => `${card(T("translate"), `<p class="muted">${T("tr_help")}</p>${fld(T("provider"), "translate.provider", { select: [["google", "Google (Kurdish ✓)"], ["mymemory", "MyMemory"], ["libre", "LibreTranslate"]] })}<div class="grid2">${fld("LibreTranslate URL", "translate.libreUrl", { dir: "ltr" })}${fld("API key", "translate.libreKey", { dir: "ltr" })}</div>${sw("Ctrl+S → " + T("save_tr"), "translate.auto")}`)}
    ${card(T("fill"), `<p class="muted">${T("fill_h")}</p><button class="btn pri" id="fillAll">${I("lang")}${T("fill")}</button><span class="muted" id="fillP"></span>`)}
    ${card(T("glossary"), rep("translate.glossary", T("glossary"), (p) => `<div class="grid3">${fld("AR", p + ".ar")}${fld("EN", p + ".en", { dir: "ltr" })}${fld("KU", p + ".ckb")}</div>`, null, T("new_term")))}`;
  V.translate.after = (root) => {
    $("#fillAll", root).onclick = async (e) => {
      const b = e.currentTarget; b.disabled = true;
      const objs = mlObjs(D).filter((o) => LANGS.some((l) => o[l] && String(o[l]).trim()) && LANGS.some((l) => !o[l] || !String(o[l]).trim()));
      let n = 0;
      for (const o of objs) { try { await trObj(o, true); } catch (er) { if (er.message === "login") return; } $("#fillP").textContent = ` ${++n}/${objs.length}`; }
      markDirty(); b.disabled = false; toast(T("tr_done"), "ok");
    };
  };

  V.backup = async () => {
    let list = []; if (M.api) { try { list = await api("backups"); } catch (e) {} }
    return `${card(T("backup"), `<div class="row wrap"><button class="btn" id="exp">${T("export")}</button><label class="btn">${T("import")}<input type="file" accept="application/json" hidden id="imp"></label><button class="btn dan" id="rst">${T("reset")}</button></div>`)}
      ${M.api ? card(T("srv_bk"), `<ul class="bk">${list.slice(0, 20).map((x) => `<li>${esc(x)}</li>`).join("") || `<li class="muted">${T("no_data")}</li>`}</ul>`) : ""}`;
  };
  V.backup.after = (root) => {
    $("#exp", root).onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(D, null, 1)], { type: "application/json" })); a.download = "mustafa-content-" + new Date().toISOString().slice(0, 10) + ".json"; a.click(); };
    $("#imp", root).onchange = async (e) => { try { const j = JSON.parse(await e.target.files[0].text()); if (!j.company) throw new Error("invalid"); D = M.merge(M.clone(window.MM_DEFAULT), j); if (Array.isArray(j.products)) D.products = j.products; markDirty(); toast(T("imported"), "ok"); render(); } catch (er) { toast(String(er.message), "err"); } };
    $("#rst", root).onclick = async () => { if (!(await ask(T("reset_q")))) return; D = M.clone(window.MM_DEFAULT); markDirty(); render(); };
  };

  V.account = () => GHM() ? card(T("gh"), `<p class="muted">${T("gh_on")}: <b dir="ltr">${esc(ghCfg().owner)}/${esc(ghCfg().repo)}</b> · ${esc(ghCfg().branch)}</p><p class="muted">${T("gh_help")}</p><button class="btn dan" id="ghOut">${T("logout")}</button>`) + card(T("pw_change"), `<form id="ghpw" class="narrow"><label class="fld"><span>${T("set_pw")}</span><input class="inp" type="password" id="ghnpw" autocomplete="new-password" minlength="8" required><small>${T("set_pw_h")}</small></label><button class="btn pri">${T("pw_change")}</button></form>`) : M.api ? card(T("pw_change"), `<form id="pwf" class="narrow"><label class="fld"><span>${T("pw_old")}</span><input class="inp" type="password" id="pwo" autocomplete="current-password"></label><label class="fld"><span>${T("pw_new")}</span><input class="inp" type="password" id="pwn" autocomplete="new-password" minlength="8"></label><button class="btn pri">${T("pw_change")}</button></form>`)
    : card(T("pw_change"), `<form id="pwf" class="narrow"><label class="fld"><span>${T("pw_new")}</span><input class="inp" type="password" id="pwn" minlength="4"></label><button class="btn pri">${T("pw_change")}</button><p class="muted">${T("local_note")}</p></form>`);
  V.account.after = (root) => GHM() ? (($("#ghpw", root).onsubmit = async (e) => { e.preventDefault(); const v = $("#ghnpw").value; if (v.length < 8) return toast(T("pw_short"), "err"); try { await sealToken(v); toast(T("pw_set_ok"), "ok"); $("#ghnpw").value = ""; } catch (er) { if (er.message !== "login") toast(String(er.message), "err"); } }), $("#ghOut", root).onclick = () => { M.store.set(GHK, Object.assign(ghCfg(), { token: "" })); token = null; M.store.sset("mmadmin.token", ""); loginView(); }) : ($("#pwf", root).onsubmit = async (e) => {
    e.preventDefault();
    if (!M.api) { M.store.set("mmadmin.localpw", $("#pwn").value); toast(T("saved"), "ok"); return; }
    try { await api("password", { method: "POST", body: JSON.stringify({ old: $("#pwo").value, next: $("#pwn").value }) }); toast(T("pw_changed"), "ok"); token = null; M.store.sset("mmadmin.token", ""); setTimeout(loginView, 900); } catch (er) { toast(String(er.message), "err"); }
  });

  /* ---------------- render ---------------- */
  async function render() {
    const v = $("#view"); if (!v) return;
    const y = v.scrollTop, fn = V[view] || V.dashboard;
    $("#vt").textContent = T(view in V ? view : "dashboard");
    v.innerHTML = await fn();
    bind(v); bindMedia(v, render); bindRep(v, BLANK, render);
    fn.after && fn.after(v);
    v.scrollTop = y;
  }
  function start() { shell(); render(); }

  async function ghLoad() {
    try { const c = ghCfg(), r = await gh(`/contents/data/content.json?ref=${encodeURIComponent(c.branch)}`, { cache: "no-store", headers: { Accept: "application/vnd.github.raw+json" } }); if (r.ok) { const j = await r.json(); if (j && j.company) { M.data = M.merge(M.clone(window.MM_DEFAULT), j); if (Array.isArray(j.products)) M.data.products = j.products; D = M.clone(M.data); } } } catch (e) {}
  }
  (async function boot() {
    await M.load();
    D = M.clone(M.data);
    if (GHM() && token === "gh" && ghCfg().token) await ghLoad();
    if (M.api) { try { const r = await (await fetch(M.root() + "api/ping")).json(); M.mustChange = r.mustChange; } catch (e) {} }
    const okTok = GHM() ? token === "gh" && !!ghCfg().token : M.api ? token && token !== "local" : token === "local";
    if (okTok) start(); else loginView();
  })();
})();
