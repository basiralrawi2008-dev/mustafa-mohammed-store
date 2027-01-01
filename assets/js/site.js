/* Site v3 (midnight theme).
   Home: intro, cinematic hero with rotating word, statement, scroll-driven hero, 360° showroom of real photos,
   arched doors, lit shelf, stacked order steps, call to action, contact.
   Store / men / women: lit shelf with filters. Product: spotlight stage with slide-to-order. Bag → one WhatsApp message.
   Every animation can be switched off from the panel (D.motion). */
(async function () {
  const M = window.MM, esc = M.esc, L = M.L, t = M.t, hl = M.hl, I = M.icon;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page;
  await M.load();
  M.initLang();
  const D = M.data, MO = D.motion || {};
  const on = (k) => MO[k] !== false;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const visible = () => D.products.filter((p) => p.on !== false);
  const waHello = () => M.waLink(M.fill(t("hello_wa"), { company: L(D.company.name) }));
  document.body.classList.toggle("no-reveal", !on("reveal"));
  document.body.classList.toggle("kb", on("kenburns"));

  /* ================= header / footer ================= */
  const socLinks = () => { const c = D.company; return [["instagram", c.instagram, "Instagram"], ["facebook", c.facebook, "Facebook"], ["wa", waHello(), t("whatsapp")], ["pin", c.mapUrl || (c.lat ? `https://maps.google.com/?q=${c.lat},${c.lng}` : ""), t("location")]].filter((x) => x[1]).map(([k, u, l]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(l)}" title="${esc(l)}">${I(k)}</a>`).join(""); };
  function header() {
    const c = D.company, here = (p) => (page === p ? ' aria-current="page"' : "");
    const links = `<a href="index.html"${here("home")}>${t("home")}</a><a href="shop.html"${page === "shop" || page === "men" || page === "women" ? ' aria-current="page"' : ""}>${t("shop")}</a><a href="index.html#contact">${t("contact")}</a>`;
    $("#hdr").innerHTML = `<div class="hdr-in">
      <a class="brand" href="index.html" aria-label="${esc(L(c.name))}"><img src="${esc(M.src(c.logo))}" alt="" width="44" height="44"><span><b>${esc(L(c.short))}</b><small>${esc(L(c.tagline))}</small></span></a>
      <nav class="nav" id="nav">${links}<div class="nav-soc">${socLinks()}</div><div class="nav-langs">${Object.keys(M.LANGS).map((l) => `<button data-lang="${l}" class="${M.lang === l ? "on" : ""}">${M.LANGS[l].label}</button>`).join("")}</div></nav>
      <div class="hdr-act">
        <div class="hsoc">${socLinks()}</div>
        <div class="langs" role="group" aria-label="${t("lang")}">${Object.keys(M.LANGS).map((l) => `<button data-lang="${l}" class="${M.lang === l ? "on" : ""}" title="${M.LANGS[l].label}">${M.LANGS[l].short}</button>`).join("")}</div>
        <button class="ico-btn" id="bagBtn" aria-label="${t("bag")}">${I("bag")}<span class="badge" id="bagN"></span></button>
        <button class="ico-btn burger" id="burger" aria-label="${t("menu")}"><span></span><span></span></button>
      </div></div>`;
    $$("button[data-lang]").forEach((b) => (b.onclick = () => M.setLang(b.dataset.lang)));
    $("#bagBtn").onclick = openBag;
    $("#burger").onclick = () => document.body.classList.toggle("menu-open");
    $$("#nav a").forEach((a) => (a.onclick = () => document.body.classList.remove("menu-open")));
    bagBadge();
  }
  function footer() {
    const c = D.company, soc = [["instagram", c.instagram], ["facebook", c.facebook], ["tiktok", c.tiktok]].filter((x) => x[1]);
    $("#ftr").innerHTML = `<div class="wrap ftr-in">
      <div class="ftr-brand"><img src="${esc(M.src(c.logo))}" alt="" width="60" height="60"><div><b>${esc(L(c.name))}</b><span>${esc(L(c.tagline))}</span></div></div>
      <div class="ftr-col"><h4>${t("pages")}</h4><a href="index.html">${t("home")}</a><a href="shop.html">${t("shop")}</a></div><div class="ftr-col"><h4>${t("shop")}</h4><a href="shop.html#men">${t("sec_men")}</a><a href="shop.html#women">${t("sec_women")}</a></div>
      <div class="ftr-col"><h4>${t("contact")}</h4><a href="tel:${esc(c.phone.replace(/\s/g, ""))}" dir="ltr">${esc(c.phone)}</a><a href="${esc(waHello())}" target="_blank" rel="noopener">${t("whatsapp")}</a>${c.mapUrl ? `<a href="${esc(c.mapUrl)}" target="_blank" rel="noopener">${t("location")}</a>` : ""}</div>
      <div class="ftr-col"><h4>${t("legal")}</h4>${legalDocs().map((d) => `<a href="${esc(d.id)}.html">${esc(L(d.title))}</a>`).join("")}</div>
      <div class="ftr-col"><h4>${t("follow")}</h4><div class="soc">${socLinks()}</div></div>
    </div><div class="wrap ftr-bot"><span>© ${new Date().getFullYear()} ${esc(L(c.name))} · ${t("rights")}</span><span class="ftr-en">${esc(c.name.en)}</span></div>`;
  }
  function waFloat() {
    let a = $("#waF"); if (!a) { a = document.createElement("a"); a.id = "waF"; a.className = "wa-float"; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); }
    a.href = waHello(); a.setAttribute("aria-label", t("whatsapp")); a.innerHTML = I("wa");
    a.onclick = () => M.track("whatsapp", { src: "float" });
  }

  /* ================= intro ================= */
  function intro() {
    const el = $("#intro");
    const want = on("intro") && (D.look.intro !== false);
    if (!want || page !== "home" || M.store.sget("mm.intro")) { el.remove(); return; }
    M.store.sset("mm.intro", "1");
    el.classList.add("in2");
    el.innerHTML = `<div class="in2-p t"></div><div class="in2-p b"></div><div class="in2-c"><div class="in2-name">${esc(L(D.company.short))}</div><div class="in2-tape" aria-hidden="true"><i class="in2-tk"></i><span class="in2-n">0</span><span class="in2-n e">150</span></div>${L(D.look.introText) ? `<div class="in2-sub">${esc(L(D.look.introText))}</div>` : ""}</div>`;
    document.body.classList.add("intro-on");
    const done = () => { el.classList.add("out"); document.body.classList.remove("intro-on"); setTimeout(() => el.remove(), 1000); };
    setTimeout(done, 2300); el.onclick = done;
  }

  /* ================= price + small parts ================= */
  function priceHtml(p, cls) {
    const x = M.price(p);
    if (!x.show) return `<span class="price req ${cls || ""}">${t("price_req")}</span>`;
    return `<span class="price ${cls || ""}">${x.was ? `<s>${M.money(x.was)}</s>` : ""}<b>${M.money(x.now)}</b></span>`;
  }
  function flags(p) {
    const x = M.price(p);
    return `${p.soldOut ? `<span class="flag out">${t("sold_out")}</span>` : x.show && x.pct ? `<span class="flag sale">−${x.pct}%</span>` : L(p.badge) ? `<span class="flag">${esc(L(p.badge))}</span>` : ""}`;
  }
  const words = (s) => {
    const out = [];
    hl(s).split(/(<em class="hl">.*?<\/em>)/).forEach((part) => {
      if (part.startsWith("<em")) out.push(part);
      else part.split(/\s+/).filter(Boolean).forEach((w) => { if (/^[.,،!?؟:;]+$/.test(w) && out.length) out[out.length - 1] += w; else out.push(w); });
    });
    return out.map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(" ");
  };
  const secHead = (title, sub, eyebrow, cls) => `<div class="wrap sec-h ${cls || ""} rv">${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ""}<h2 class="h2">${hl(L(title))}</h2>${L(sub) ? `<p>${esc(L(sub))}</p>` : ""}</div>`;

  /* ================= home ================= */
  function home() {
    const H = D.home, S = H.sections || {};
    let h = hero(H);
    const order = (H.order && H.order.length ? H.order : ["rack", "statement", "showroom", "shelf", "steps", "cta", "contact"]);
    const B = {
      statement: () => `<section class="statement wrap" id="statement"><p class="st-words ${on("statement") ? "" : "lit-all"}">${words(L(H.statement))}</p>
        <div class="figs">${H.figures.map((f, i) => `<div class="fig rv" style="--d:${i * 80}ms"><b>${esc(f.value)}</b><span>${esc(L(f.label))}</span></div>`).join("")}</div></section>`,
      cats: () => catsHome(H.cats || {}),
      showroom: () => { const it = in360(); return it.length > 2 ? showroom(H.showroom || {}, it) : ""; },
      rack: () => { const it = rackItems(); return it.length > 1 ? rack(H.rack || {}, it) : ""; },
      rail: () => { const it = visible().filter((p) => p.cut && p.rail !== false); return it.length ? rail(H.rail || {}, it) : ""; },
      doors: () => doors(H.doors),
      shelf: () => { const list = visible().filter((p) => p.featured !== false).slice(0, Number(H.shelf.count) || 4); return list.length ? `<section class="shelf-s" id="shelf">${secHead(H.shelf.title, H.shelf.sub, t("store"))}<div class="wrap">${shelf(list)}</div><div class="center rv"><a class="btn btn-line" href="shop.html">${t("view_all")}${I("arrow", "flip")}</a></div></section>` : ""; },
      steps: () => steps(H.steps),
      cta: () => `<section class="cta"><div class="cta-bg" style="background-image:url('${esc(M.src(H.cta.image))}')"></div><div class="cta-shade"></div><div class="wrap cta-c rv"><h2 class="display">${hl(L(H.cta.title))}</h2><p>${esc(L(H.cta.text))}</p><div class="row-btns"><a class="btn btn-gold" href="shop.html">${t("store")}${I("arrow", "flip")}</a><a class="btn btn-glass" target="_blank" rel="noopener" href="${esc(waHello())}">${I("wa")}${t("ask_wa")}</a></div></div></section>`,
      contact: () => contact()
    };
    order.forEach((k) => { if (S[k] !== false && B[k]) h += B[k](); });
    $("#main").innerHTML = h;
    heroRun(); statementRun();
    if ($("#rackStage")) rackRun(rackItems());
    if ($("#v3Stage")) ringRun(in360());
    if ($("#railBox")) railRun(visible().filter((p) => p.cut && p.rail !== false));
    doorsRun(); stackRun();
  }

  /* ================= cinematic hero slider (GSAP) ================= */
  const heroSlides = (H) => (H.hero.slides || []).map((s) => (typeof s === "string" ? { bg: s } : s)).filter((s) => s.bg || s.image);
  const hrefOf = (l) => (l === "wa" ? waHello() : l || "shop.html");
  /* words, not letters: Arabic and Kurdish letters must stay joined */
  function wordSplit(txt) {
    let hot = false;
    return String(txt || "").split("\n").map((line) => line.split(/\s+/).filter(Boolean).map((w) => {
      const a = w.startsWith("*"), b = w.endsWith("*") && w.length > 1; if (a) hot = true;
      const clean = w.replace(/\*/g, ""), out = `<span class="cw"><span class="${hot ? "hl" : ""}">${esc(clean)}</span></span>`;
      if (b) hot = false; return out;
    }).join(" ")).join("<br>");
  }
  function hero(H) {
    const S = heroSlides(H); if (!S.length) return "";
    const HS = H.heroScroll || {}, pin = on("heroScroll");
    return `<div class="hero-pin${pin ? " on" : ""}" id="heroPin"><section class="hero cine" id="hero" aria-roledescription="carousel">
      ${S.map((s, i) => `<div class="cs${i ? "" : " on"}" data-i="${i}" aria-hidden="${i ? "true" : "false"}">
        <div class="cs-bg" style="background-image:url('${esc(M.src(s.bg || s.image))}')"></div>
        ${s.image ? `<div class="cs-fig"><div class="cs-figin"><img src="${esc(M.src(s.image))}" alt="" draggable="false"><i class="cs-sheen" style="-webkit-mask-image:url('${esc(M.src(s.image))}');mask-image:url('${esc(M.src(s.image))}')"></i></div><i class="cs-floor"></i></div>` : ""}
        <div class="wrap cs-c">
          ${L(s.eyebrow) ? `<span class="eyebrow cs-eye">${esc(L(s.eyebrow))}</span>` : ""}
          <h${i ? 2 : 1} class="cs-t">${wordSplit(L(s.title))}</h${i ? 2 : 1}>
          <span class="cs-line"></span>
          ${L(s.text) ? `<p class="cs-p">${esc(L(s.text))}</p>` : ""}
          <div class="row-btns cs-b">${L(s.btn) ? `<a class="btn btn-gold" href="${esc(hrefOf(s.link))}" ${s.link === "wa" ? 'target="_blank" rel="noopener"' : ""}>${esc(L(s.btn))}${I("arrow", "flip")}</a>` : ""}${L(s.btn2) ? `<a class="btn btn-glass" href="${esc(hrefOf(s.link2))}" ${s.link2 === "wa" ? 'target="_blank" rel="noopener"' : ""}>${s.link2 === "wa" ? I("wa") : ""}${esc(L(s.btn2))}</a>` : ""}</div>
        </div></div>`).join("")}
      <div class="cs-light"></div><div class="cs-vig"></div>
      <div class="cs-nav wrap">
        <div class="hero-idx"><b id="heroN">01</b><span>/ ${String(S.length).padStart(2, "0")}</span></div>
        ${S.length > 1 ? `<div class="cs-bars">${S.map((_, i) => `<button class="${i ? "" : "on"}" data-go="${i}" aria-label="${i + 1}"><i></i></button>`).join("")}</div>
        <div class="cs-arrows"><button id="csPrev" aria-label="${t("prev")}">${I("left", "flip-rtl")}</button><button id="csNext" aria-label="${t("next")}">${I("right", "flip-rtl")}</button></div>` : ""}
        <div class="scroll-cue"><span>${t("scroll")}</span><i></i></div>
      </div>
      ${pin && L(HS.title) ? `<div class="hs-out" aria-hidden="true"><i class="hs-lamp"></i><p class="hs-t">${wordSplit(L(HS.title))}</p>${L(HS.sub) ? `<p class="hs-s">${esc(L(HS.sub))}</p>` : ""}</div>` : ""}
    </section></div>`;
  }
  function heroRun() {
    const root = $("#hero"); if (!root) return;
    const G = window.gsap, slides = $$(".cs", root), bars = $$(".cs-bars button", root), n = slides.length;
    const rtl = document.documentElement.dir === "rtl", dir = rtl ? -1 : 1;
    const secs = clamp(Number((D.home.hero || {}).interval) || 7, 3, 30);
    const zoomOn = on("heroZoom"), bodyOn = on("heroBody"), textOn = on("heroText"), autoOn = on("heroAuto");
    let cur = 0, timer = 0, busy = false, loops = [];
    window.__heroKill && window.__heroKill();
    const parts = (s) => ({ bg: $(".cs-bg", s), fig: $(".cs-figin", s), sheen: $(".cs-sheen", s), eye: $(".cs-eye", s), words: $$(".cw > span", s), line: $(".cs-line", s), p: $(".cs-p", s), b: $(".cs-b", s) });
    const bar = (i) => { bars.forEach((b, k) => { b.classList.toggle("on", k === i); const f = $("i", b); if (!f) return; f.style.transition = "none"; f.style.transform = "scaleX(0)"; if (k === i && autoOn && n > 1) { void f.offsetWidth; f.style.transition = `transform ${secs}s linear`; f.style.transform = "scaleX(1)"; } }); $("#heroN").textContent = String(i + 1).padStart(2, "0"); };
    function enter(i) {
      const s = slides[i], P = parts(s);
      slides.forEach((x, k) => { x.classList.toggle("on", k === i); x.setAttribute("aria-hidden", k === i ? "false" : "true"); });
      loops.forEach((l) => l.kill()); loops = [];
      if (!G) return;
      const tl = G.timeline();
      if (P.bg) { G.set(P.bg, { scale: zoomOn ? 1.2 : 1.04, xPercent: 0 }); if (zoomOn) loops.push(G.to(P.bg, { scale: 1.04, xPercent: -1.5 * dir, duration: secs + 2, ease: "power1.out" })); }
      if (P.fig) {
        tl.fromTo(P.fig, { opacity: 0, x: 70 * -dir, scale: 1.08, filter: "brightness(.4) blur(6px)" }, { opacity: 1, x: 0, scale: 1, filter: "brightness(1) blur(0px)", duration: 1.6, ease: "power3.out" }, 0);
        if (zoomOn) loops.push(G.to(P.fig, { scale: 1.07, duration: secs + 2, ease: "none", delay: 1.6 }));
        if (bodyOn) loops.push(G.to($("img", P.fig), { y: -7, rotation: 0.6 * dir, transformOrigin: "50% 100%", duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1 }));
        if (P.sheen) { G.set(P.sheen, { xPercent: -140 }); loops.push(G.to(P.sheen, { xPercent: 140, duration: 2.2, ease: "power2.inOut", delay: 1.2, repeat: -1, repeatDelay: 3.5 })); }
      }
      if (textOn) {
        if (P.eye) tl.fromTo(P.eye, { opacity: 0, y: 18, letterSpacing: "0.5em" }, { opacity: 1, y: 0, letterSpacing: "", duration: 1, ease: "power3.out" }, 0.25);
        tl.fromTo(P.words, { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.09, ease: "power4.out" }, 0.35);
        if (P.line) tl.fromTo(P.line, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power3.inOut" }, 0.8);
        if (P.p) tl.fromTo(P.p, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, 1);
        if (P.b) tl.fromTo(P.b.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power2.out" }, 1.15);
      } else G.set([P.eye, ...P.words, P.line, P.p, P.b && P.b.children].flat().filter(Boolean), { clearProps: "all", opacity: 1 });
      loops.push(tl);
    }
    function go(i) {
      if (busy || n < 2) return; i = (i + n) % n; if (i === cur) return;
      const old = slides[cur], P = parts(old); busy = true;
      const done = () => { cur = i; enter(i); bar(i); busy = false; sched(); };
      if (!G) { done(); return; }
      G.timeline({ onComplete: done })
        .to([P.b, P.p, P.line, P.eye].filter(Boolean), { opacity: 0, y: -14, duration: 0.35, stagger: 0.04, ease: "power2.in" }, 0)
        .to(P.words, { yPercent: -110, opacity: 0, duration: 0.45, stagger: 0.03, ease: "power3.in" }, 0)
        .to(P.fig || {}, { opacity: 0, x: 60 * dir, duration: 0.6, ease: "power2.in" }, 0.05);
    }
    const sched = () => { clearTimeout(timer); if (autoOn && n > 1) timer = setTimeout(() => { if (!document.body.contains(root)) return; if (document.hidden || window.__heroHold) return sched(); go(cur + 1); }, secs * 1000); };
    bars.forEach((b) => (b.onclick = () => go(+b.dataset.go)));
    const nx = $("#csNext", root), pv = $("#csPrev", root); if (nx) nx.onclick = () => go(cur + 1); if (pv) pv.onclick = () => go(cur - 1);
    let sx = null; root.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") sx = e.clientX; });
    root.addEventListener("pointerup", (e) => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) go(cur + ((dx < 0) !== rtl ? 1 : -1)); });
    /* the model follows the mouse a little */
    const mm = (e) => { if (!G || !bodyOn) return; const f = $(".cs.on .cs-fig", root); if (!f) return; const kx = e.clientX / innerWidth - 0.5, ky = e.clientY / innerHeight - 0.5; G.to(f, { x: kx * 18, y: ky * 10, duration: 1.2, ease: "power2.out" }); };
    if (matchMedia("(hover: hover)").matches) root.addEventListener("mousemove", mm);
    window.__heroKill = () => { clearTimeout(timer); loops.forEach((l) => l.kill()); };
    enter(0); bar(0); sched();
    heroScrollRun(root);
  }
  /* scroll-driven opening: 0 → 1 over the first screen and a bit of scrolling */
  function heroScrollRun(root) {
    const pin = $("#heroPin"); if (!pin || !pin.classList.contains("on")) return;
    const words = $$(".hs-t .cw > span", root), sm = (x) => x * x * (3 - 2 * x);
    let raf = 0;
    const up = () => {
      raf = 0; if (!document.body.contains(pin)) return;
      const total = pin.offsetHeight - innerHeight, p = clamp(-pin.getBoundingClientRect().top / Math.max(1, total), 0, 1);
      const push = sm(clamp(p / 0.62, 0, 1)), text = sm(clamp(p / 0.3, 0, 1)), out = sm(clamp((p - 0.42) / 0.38, 0, 1));
      root.style.setProperty("--hp", push.toFixed(4)); root.style.setProperty("--ht", text.toFixed(4)); root.style.setProperty("--ho", out.toFixed(4));
      const lit = Math.round(clamp((p - 0.48) / 0.4, 0, 1) * words.length);
      words.forEach((w, k) => w.classList.toggle("lit", k < lit));
      window.__heroHold = p > 0.02;
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(up); };
    removeEventListener("scroll", window.__hsAsk || ask); window.__hsAsk = ask;
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); up();
  }

  function statementRun() {
    const s = $(".statement"); if (!s || !on("statement")) return;
    const ws = $$(".w", s);
    const up = () => {
      const r = s.getBoundingClientRect(), vh = innerHeight;
      const p = clamp((vh * 0.85 - r.top) / (vh * 0.6), 0, 1), n = Math.round(p * ws.length);
      ws.forEach((w, k) => w.classList.toggle("lit", k < n));
    };
    removeEventListener("scroll", window.__stUp || up); window.__stUp = up;
    addEventListener("scroll", up, { passive: true }); up();
  }

  /* ================= scroll rack: suits slide along a rod as you scroll (reel DhYKknYAgDw) ================= */
  const rackItems = () => visible().filter((p) => p.cut && p.rail !== false);
  function rack(K, items) {
    const per = clamp(Number(K.length) || 60, 35, 140);
    return `<section class="rack-s" id="rack" style="height:calc(100svh + ${(items.length - 1) * per + 40}svh)">
      <div class="rk-stage" id="rackStage">
        <div class="rk-name" id="rkName" aria-hidden="true"></div>
        <div class="wrap rk-head"><h2 class="h2">${hl(L(K.title))}</h2>${L(K.sub) ? `<p>${esc(L(K.sub))}</p>` : ""}</div>
        <div class="rk-lamp" aria-hidden="true"><i></i></div><div class="rk-cone" aria-hidden="true"></div>
        <div class="rk-rod" aria-hidden="true"><i></i></div>
        <div class="rk-track">${items.map((p, i) => `<button class="rk-it" data-i="${i}" aria-label="${esc(M.plain(L(p.name)))}"><span class="rk-hook"></span><img src="${esc(M.src(p.cut))}" alt="" draggable="false" loading="${i < 3 ? "eager" : "lazy"}"><span class="rk-pt" aria-hidden="true"><i></i><b></b></span></button>`).join("")}</div>
        <div class="rk-floor" aria-hidden="true"></div>
        <aside class="rk-info" id="rkInfo" aria-live="polite"></aside>
        <div class="rk-bar wrap"><span class="rk-n" id="rkN"></span><span class="rk-line"><i id="rkFill"></i></span><a class="btn btn-line sm" href="shop.html">${t("view_all")}</a></div>
      </div></section>`;
  }
  function rackRun(items) {
    const stage = $("#rackStage"), sec = $("#rack"); if (!stage) return;
    const els = $$(".rk-it", stage), n = items.length, rtl = document.documentElement.dir === "rtl";
    const info = $("#rkInfo"), nameEl = $("#rkName"), sm = (x) => x * x * (3 - 2 * x);
    els.forEach((el, i) => { const pr = M.price(items[i]); $(".rk-pt b", el).innerHTML = pr.show ? M.money(pr.now) : ""; el.onclick = () => openProduct(items[i].id); });
    let cur = -1, last = 0, tilt = 0, raf = 0, prevF = 0;
    function fill(i) {
      const p = items[i], d = p.details || {};
      const rows = [["material", "d_material"], ["care", "d_care"], ["fit", "d_fit"], ["origin", "d_origin"]].filter(([k]) => L(d[k]));
      info.innerHTML = `<i class="rk-str"></i><div class="rk-card"><span class="rk-eye">${String(i + 1).padStart(2, "0")}</span><h3>${esc(M.plain(L(p.name)))}</h3>
        ${rows.slice(0, 3).map(([k, w]) => `<div class="rk-row"><b>${t(w)}</b><p>${esc(L(d[k]))}</p></div>`).join("")}
        <div class="rk-pr">${priceHtml(p, "big")}</div>
        <div class="row-btns"><button class="btn btn-gold sm" data-open="${esc(p.id)}">${t("details")}</button>${p.soldOut ? "" : `<button class="btn btn-wa sm" data-wa="${esc(p.id)}">${I("wa")}${t("order_wa")}</button>`}</div></div>`;
      nameEl.textContent = M.plain(L(p.name));
      $("#rkN").textContent = String(i + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0");
    }
    function frame(now) {
      raf = 0; if (!document.body.contains(stage)) return;
      const total = sec.offsetHeight - innerHeight, p = clamp(-sec.getBoundingClientRect().top / Math.max(1, total), 0, 1);
      /* rest on each suit: the move happens in the middle of each step */
      const x = p * (n - 1), k = Math.min(n - 2, Math.floor(x)), f = n < 2 ? 0 : k + sm(clamp((x - k - 0.18) / 0.64, 0, 1));
      const dt = Math.max(16, (now || 16) - last); last = now || 0;
      const vel = (f - prevF) / dt * 1000; prevF = f;
      tilt += (clamp(-vel * 9, -14, 14) - tilt) * 0.18;
      const W = innerWidth, gap = W < 700 ? W * 0.5 : Math.min(300, W * 0.2), side = rtl ? 1 : -1, shift = W < 900 ? 0 : W * 0.07;
      els.forEach((el, j) => {
        const d = j - f, a = Math.abs(d), c = Math.max(0, 1 - a);
        el.style.setProperty("--x", ((d * gap + shift) * side).toFixed(1) + "px");
        el.style.setProperty("--s", (0.56 + c * 0.5).toFixed(3));
        el.style.setProperty("--lit", c.toFixed(3));
        el.style.setProperty("--r", (tilt * (0.6 + 0.4 * Math.min(a, 1)) * side).toFixed(2) + "deg");
        el.style.opacity = d < 0 ? Math.max(0, 1 + d * 0.9).toFixed(3) : (d > 3.2 ? 0 : 1);
        el.style.zIndex = 20 - Math.round(a * 4);
      });
      const c = Math.round(f), near = sm(clamp(1 - Math.abs(f - c) * 3, 0, 1));
      if (c !== cur) { cur = c; fill(c); els.forEach((el, j) => el.classList.toggle("on", j === c)); }
      stage.style.setProperty("--near", near.toFixed(3));
      stage.style.setProperty("--swing", (tilt * 0.8).toFixed(2) + "deg");
      $("#rkFill").style.transform = `scaleX(${(n < 2 ? 1 : f / (n - 1)).toFixed(4)})`;
      if (Math.abs(tilt) > 0.05) ask();
    }
    const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
    removeEventListener("scroll", window.__rkAsk || ask); window.__rkAsk = ask;
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); frame(0);
  }

  /* ================= 360° viewer: one suit, turn it all the way round, colours underneath ================= */
  const in360 = () => visible().filter((p) => p.in360 !== false && (p.cut || p.color || (p.spin || []).length));
  function showroom(S, items) {
    return `<section class="v3-s" id="showroom">${secHead(S.title, S.sub, "360°")}
      <div class="wrap v3-w">
        <div class="v3-stage" id="v3Stage" tabindex="0" aria-label="360°" aria-describedby="v3Hint">
          <div class="v3-halo" aria-hidden="true"></div><div class="v3-rays" aria-hidden="true"></div>
          <div class="v3-gl" id="v3Gl"></div>
          <img class="v3-fb" id="v3Fb" alt="" draggable="false">
          <div class="v3-floor" aria-hidden="true"><i></i></div>
          <div class="v3-gauge" aria-hidden="true"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><path id="v3Arc" d="M22 3 A19 19 0 0 1 22 3"/></svg><b id="v3Deg">0°</b></div>
          <div class="v3-hint" id="v3Hint">${I("rotate")}<span>${t("drag")}</span></div>
          <div class="v3-views" role="group" aria-label="360°"><button data-face="0">${t("v_front")}</button><button data-face="90">${t("v_side")}</button><button data-face="180">${t("v_back")}</button></div>
        </div>
        <div class="v3-under">
          ${items.length > 1 ? `<div class="v3-sw" role="radiogroup" aria-label="${t("pick_color")}">${items.map((p, i) => `<button role="radio" aria-checked="${i ? "false" : "true"}" class="v3-c${i ? "" : " on"}" data-c="${i}" style="--c:${esc(p.color || "#888")}" title="${esc(M.plain(L(p.name)))}"><i></i></button>`).join("")}</div>` : ""}
          <div class="v3-info" id="v3Info" aria-live="polite"></div>
        </div>
        <p class="v3-credit" dir="ltr">3D model: <a href="https://sketchfab.com/3d-models/man-black-business-suit-7a669a06fb954d459985ccaa98672177" target="_blank" rel="noopener">“Man Black Business Suit”</a> by Style3D CG, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, recoloured.</p>
      </div></section>`;
  }
  function ringRun(items) {
    const stage = $("#v3Stage"); if (!stage) return;
    const host = $("#v3Gl"), fb = $("#v3Fb"), degEl = $("#v3Deg"), arc = $("#v3Arc");
    const speed = clamp(Number((D.home.showroom || {}).speed) || 30, 8, 120), auto = on("ringSpin");
    let a = 0, vel = 0, drag = null, goal = null, cur = 0, hold = performance.now() + 1500, last = performance.now(), g3 = null, frames = null;
    function info() {
      const p = items[cur];
      $("#v3Info").innerHTML = `<h3>${esc(M.plain(L(p.name)))}</h3>${priceHtml(p, "big")}
        <div class="row-btns"><button class="btn btn-gold sm" data-open="${esc(p.id)}">${t("details")}</button>${p.soldOut ? `<span class="flag out">${t("sold_out")}</span>` : `<button class="btn btn-wa sm" data-wa="${esc(p.id)}">${I("wa")}${t("order_wa")}</button>`}</div>`;
    }
    function show(i) {
      cur = i; const p = items[i]; info();
      $$(".v3-c", stage.parentNode.parentNode).forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-checked", k === i ? "true" : "false"); });
      frames = (p.spin || []).length >= 8 ? p.spin.map((u) => M.src(u)) : null;
      stage.classList.toggle("frames", !!frames);
      if (frames) { frames.forEach((u) => { const im = new Image(); im.src = u; }); paint(); return; }
      if (p.cut) fb.src = M.src(p.cut);
      if (g3) { g3.color(p.color || "#1f2a48"); vel = 5; }
    }
    function paint() {
      const d = ((a % 360) + 360) % 360, r = (d * Math.PI) / 180;
      degEl.textContent = Math.round(d) + "°";
      const e = (d / 360) * 2 * Math.PI, x = 22 + 19 * Math.sin(e), y = 22 - 19 * Math.cos(e);
      arc.setAttribute("d", d < 0.5 ? "M22 3 A19 19 0 0 1 22 3" : `M22 3 A19 19 0 ${d > 180 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}`);
      stage.style.setProperty("--side", Math.abs(Math.sin(r)).toFixed(3));
      $$(".v3-views button", stage).forEach((b) => { const f = +b.dataset.face, dd = Math.abs(((d - f + 540) % 360) - 180); b.classList.toggle("on", f === 90 ? Math.abs(Math.sin(r)) > 0.7 : dd < 45); });
      if (frames) { const k = Math.round((d / 360) * frames.length) % frames.length; if (fb.dataset.k !== String(k)) { fb.src = frames[k]; fb.dataset.k = k; } }
      else if (g3) { g3.set(a); g3.render(); }
      else fb.style.transform = `perspective(1200px) rotateY(${a.toFixed(1)}deg)`;
    }
    function tick(now) {
      if (!document.body.contains(stage)) { g3 && g3.destroy(); return; }
      requestAnimationFrame(tick);
      const dt = Math.min(50, now - last); last = now;
      if (!drag) {
        if (goal !== null) { a += (goal - a) * 0.09; if (Math.abs(goal - a) < 0.1) { a = goal; goal = null; hold = now + 3000; } }
        else if (Math.abs(vel) > 0.05) { a += vel; vel *= 0.94; hold = now + 1500; }
        else if (auto && now > hold) a += (360 / (speed * 1000)) * dt;
      }
      paint();
    }
    stage.addEventListener("pointerdown", (e) => { if (e.target.closest(".v3-views")) return; drag = { x: e.clientX, a, lx: e.clientX }; vel = 0; goal = null; stage.setPointerCapture(e.pointerId); stage.classList.add("grab", "used"); });
    stage.addEventListener("pointermove", (e) => { if (!drag) return; vel = (e.clientX - drag.lx) * 0.45; drag.lx = e.clientX; a = drag.a + (e.clientX - drag.x) * 0.45; });
    const up = () => { if (!drag) return; drag = null; stage.classList.remove("grab"); };
    stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
    stage.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") { goal = Math.round(a / 45) * 45 - 45; e.preventDefault(); } if (e.key === "ArrowRight") { goal = Math.round(a / 45) * 45 + 45; e.preventDefault(); } });
    $$(".v3-views button", stage).forEach((b) => (b.onclick = () => { const f = +b.dataset.face, base = Math.round((a - f) / 360) * 360; goal = base + f; stage.classList.add("used"); }));
    $$(".v3-c").forEach((b) => (b.onclick = () => show(+b.dataset.c)));
    if (window.WebGLRenderingContext) {
      const boot = () => import(M.root() + "assets/js/suit3d.js").then((m) => {
        const v = m.mount(host, { model: M.root() + "assets/models/suit.glb" });
        stage.classList.add("loading");
        v.loaded.then(() => { g3 = v; stage.classList.remove("loading"); stage.classList.add("gl"); show(cur); }, () => { v.destroy(); stage.classList.remove("loading"); });
      }).catch(() => {});
      let booted = false; const go = () => { if (booted) return; booted = true; io.disconnect(); boot(); };
      const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) go(); }, { rootMargin: "900px 0px" });
      io.observe(stage); setTimeout(go, 3500); // the model is small (1.6 MB): fetch it soon after load anyway
    }
    show(0); requestAnimationFrame(tick);
  }

  /* ================= clothes rail (reel DhYKknYAgDw) ================= */
  function rail(R, items) {
    const mq = L(R.marquee);
    return `<section class="rail-s" id="rail">
      ${mq ? `<div class="mq" aria-hidden="true"><div class="mq-t">${Array(6).fill(`<span>${esc(mq)}</span>`).join("")}</div></div>` : ""}
      ${secHead(R.title, R.sub, t("store"))}
      <div class="wrap rail" id="railBox" data-state="rail">
        <div class="rl-rod"><i></i></div>
        <div class="rl-items" id="rlItems">${items.map((p, i) => `<button class="rl-it" data-i="${i}" style="--i:${i}" aria-label="${esc(M.plain(L(p.name)))}"><span class="rl-hang"></span><img src="${esc(M.src(p.cut))}" alt="" loading="lazy" draggable="false"></button>`).join("")}</div>
        <div class="rl-name" id="rlName" aria-hidden="true">${esc(M.plain(L(items[0].name)))}</div>
        <div class="rl-focus" id="rlFocus">
          <div class="rl-big" id="rlBig"><span class="rl-hang"></span><img id="rlBigImg" alt=""></div>
          <button class="rl-tag" id="rlTag" aria-label="${t("details")}"><i class="rl-str"></i><span class="rl-tagin"><b id="rlTagP"></b><small>${t("details")}</small></span></button>
          <div class="rl-side" id="rlSide"></div>
        </div>
      </div>
      <div class="rl-card" id="rlCard" role="dialog" aria-modal="false"><div class="rl-cardin" id="rlCardIn"></div></div>
    </section>`;
  }
  function railRun(items) {
    const box = $("#railBox"); if (!box) return;
    const G = window.gsap, its = $$(".rl-it", box), nameEl = $("#rlName"), card = $("#rlCard");
    let cur = -1, st = { size: null };
    its.forEach((b, i) => {
      b.addEventListener("mouseenter", () => { if (box.dataset.state === "rail") nameEl.textContent = M.plain(L(items[i].name)); });
      b.onclick = () => focus(i, b);
    });
    function side() {
      const p = items[cur], pr = M.price(p), n = items.length;
      $("#rlTagP").innerHTML = pr.show ? M.money(pr.now) : t("price_req");
      $("#rlSide").innerHTML = `<button class="x rl-x" id="rlBack" aria-label="${t("close")}">${I("x")}</button>
        <h3 class="rl-t">${esc(M.plain(L(p.name)))}</h3><p class="rl-d">${esc(L(p.desc))}</p>
        <div class="rl-p">${priceHtml(p, "big")}</div>
        ${p.soldOut ? `<div class="sold">${t("sold_out")}</div>` : `<div class="lbl">${t("size")}</div><div class="sizes" id="rlSizes">${sizeBtns(p)}</div>
        <div class="row-btns"><button class="btn btn-gold" id="rlAdd">${I("bag")}${t("add_bag")}</button><button class="btn btn-wa" id="rlWa">${I("wa")}${t("order_wa")}</button></div>`}
        <div class="rl-nav"><button id="rlPrev" aria-label="${t("prev")}">${I("left", "flip-rtl")}</button><span>${String(cur + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}</span><button id="rlNext" aria-label="${t("next")}">${I("right", "flip-rtl")}</button></div>`;
      st = { size: null };
      $$("#rlSizes button").forEach((b) => (b.onclick = () => { st.size = b.dataset.s; $$("#rlSizes button").forEach((x) => x.classList.toggle("on", x === b)); lowNote(b, p); }));
      const need = () => { if (st.size) return false; const z = $("#rlSizes"); if (z) { z.classList.remove("shake"); void z.offsetWidth; z.classList.add("shake"); } toast(t("size_first")); return true; };
      const add = $("#rlAdd"); if (add) add.onclick = () => { if (need()) return; M.bag.add(p.id, st.size, 1); toast(t("added")); };
      const wa = $("#rlWa"); if (wa) wa.onclick = () => { if (need()) return; M.openWa(M.productText(p, st.size, 1), { src: "rail", id: p.id }); };
      $("#rlBack").onclick = back;
      $("#rlPrev").onclick = () => focus((cur - 1 + n) % n); $("#rlNext").onclick = () => focus((cur + 1) % n);
    }
    function focus(i, from) {
      const first = cur < 0; cur = i; closeCard();
      box.dataset.state = "focus"; its.forEach((b, k) => b.classList.toggle("cur", k === i));
      const img = $("#rlBigImg"); img.src = M.src(items[i].cut); side(); M.track("view", { id: items[i].id });
      if (!G) return;
      const big = $("#rlBig");
      if (first && from) {
        const a = from.getBoundingClientRect(), b = big.getBoundingClientRect();
        G.fromTo(big, { x: a.left + a.width / 2 - (b.left + b.width / 2), y: a.top - b.top, scale: a.height / b.height, opacity: 0.6 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.9, ease: "power3.inOut" });
      } else G.fromTo(big, { opacity: 0, y: -30, rotation: -2 }, { opacity: 1, y: 0, rotation: 0, duration: 0.7, ease: "back.out(1.6)" });
      G.fromTo("#rlSide > *", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out", delay: 0.2 });
      G.fromTo("#rlTag", { rotation: on("railSwing") ? 28 : 0 }, { rotation: 0, duration: 2.2, ease: "elastic.out(1,0.25)" });
    }
    function back() { closeCard(); box.dataset.state = "rail"; its.forEach((b) => b.classList.remove("cur")); cur = -1; }
    function openCard() {
      const p = items[cur], d = p.details || {};
      const rows = [["material", "d_material"], ["care", "d_care"], ["fit", "d_fit"], ["origin", "d_origin"]].filter(([k]) => L(d[k]));
      $("#rlCardIn").innerHTML = `<i class="rl-hole"></i><button class="x" id="rlCardX" aria-label="${t("close")}">${I("x")}</button><h4>${esc(M.plain(L(p.name)))}</h4>${rows.map(([k, lab]) => `<div class="rl-row"><b>${t(lab)}</b><p>${esc(L(d[k]))}</p></div>`).join("") || `<p>${esc(L(p.desc))}</p>`}`;
      card.classList.add("on"); $("#rlCardX").onclick = closeCard;
      if (G) G.fromTo("#rlCardIn", { yPercent: -130, rotation: 8 }, { yPercent: 0, rotation: 0, duration: 1.1, ease: "elastic.out(1,0.55)" });
    }
    function closeCard() { if (!card.classList.contains("on")) return; if (G) G.to("#rlCardIn", { yPercent: -130, duration: 0.45, ease: "power2.in", onComplete: () => card.classList.remove("on") }); else card.classList.remove("on"); }
    $("#rlTag").onclick = () => (card.classList.contains("on") ? closeCard() : openCard());
    card.addEventListener("click", (e) => { if (e.target === card) closeCard(); });
  }

  /* ---------- arched doors (portfolio reel) ---------- */
  function doors(Dr) {
    const items = (Dr.items || []).filter((d) => !/women/.test(d.link || "") || D.pages.women.on);
    if (!items.length) return "";
    return `<section class="doors-s" id="doors">${secHead(Dr.title, Dr.sub, "")}
      <div class="wrap door-row ${on("doors") ? "" : "static"}" style="--n:${items.length}">${items.map((d, i) => `<a class="door rv" href="${esc(d.link || "#")}" style="--c:${esc(d.color || "#1d3c8f")};--d:${i * 110}ms">
        <span class="plaque">${esc(L(d.label))}</span>
        <span class="door-frame"><span class="door-in" ${d.image ? `style="background-image:url('${esc(M.src(d.image))}')"` : ""}>${d.image ? "" : `<em class="door-mono">${esc(L(d.label))}</em>`}<span class="door-enter">${t("enter")} ${I("arrow", "flip")}</span></span>
          <span class="door-leaf"><i class="pn"></i><i class="pn"></i><i class="knob"></i></span></span></a>`).join("")}</div></section>`;
  }
  function doorsRun() {
    const row = $(".door-row"); if (!row || row.classList.contains("static")) return;
    if (matchMedia("(hover: hover)").matches) return; /* on touch screens the doors open by themselves */
    const io = new IntersectionObserver((es) => { if (!es[0].isIntersecting) return; $$(".door", row).forEach((d, i) => setTimeout(() => d.classList.add("open"), 500 + i * 380)); io.disconnect(); }, { threshold: 0.35 });
    io.observe(row);
  }

  /* ---------- lit shelf (shoe-wall reel) ---------- */
  function shelf(list, ids) {
    const all = ids || list.map((p) => p.id);
    return `<div class="shelf ${on("shelfGlow") ? "glow" : ""}" data-ids="${esc(all.join(","))}">${list.map((p, i) => `<article class="sh-item rv${p.soldOut ? " is-out" : ""}" id="p-${esc(p.id)}" style="--d:${(i % 5) * 70}ms">
        <button class="sh-img" data-open="${esc(p.id)}" aria-label="${esc(M.plain(L(p.name)))}"><img src="${esc(M.src((p.images || [])[0] || ""))}" alt="" loading="lazy">${(p.images || [])[1] ? `<img class="alt" src="${esc(M.src(p.images[1]))}" alt="" loading="lazy">` : ""}${flags(p)}</button>
        <span class="ledge"></span>
        <div class="sh-info"><h3>${esc(M.plain(L(p.name)))}</h3><div class="sh-row">${priceHtml(p)}<span class="dot" style="--c:${esc(p.color || "#999")}"></span></div>
          <div class="sh-act">${p.soldOut ? `<button class="btn btn-line sm" data-open="${esc(p.id)}">${t("details")}</button>` : `<button class="btn btn-wa sm" data-wa="${esc(p.id)}" aria-label="${t("order_wa")}">${I("wa")}<span>${t("order_wa")}</span></button>`}</div></div></article>`).join("")}</div>`;
  }

  /* ---------- stacked order steps (portfolio reel) ---------- */
  function steps(St) {
    return `<section class="stack-s" id="steps">${secHead(St.title, "", t("order_now"))}<div class="wrap stack ${on("stack") ? "live" : ""}">${St.items.map((s, i) => `<article class="stk" style="--i:${i}">
      <div class="stk-copy"><span class="stk-num">${["I", "II", "III", "IV", "V", "VI"][i] || i + 1}</span><h3>${esc(L(s.title))}</h3><p>${esc(L(s.text))}</p></div>
      <div class="stk-img" ${s.image ? `style="background-image:url('${esc(M.src(s.image))}')"` : ""}></div></article>`).join("")}</div></section>`;
  }
  function stackRun() {
    const st = $(".stack.live"); if (!st) return;
    const cards = $$(".stk", st);
    const up = () => {
      cards.forEach((c, i) => {
        const nx = cards[i + 1]; if (!nx) return;
        const a = c.getBoundingClientRect(), b = nx.getBoundingClientRect();
        const cover = clamp((a.bottom - b.top) / a.height, 0, 1);
        c.style.transform = `scale(${(1 - cover * 0.06).toFixed(3)})`; c.style.filter = `brightness(${(1 - cover * 0.45).toFixed(2)})`;
      });
    };
    removeEventListener("scroll", window.__stkUp || up); window.__stkUp = up;
    addEventListener("scroll", up, { passive: true }); up();
  }

  function contact() {
    const c = D.company, ll = c.lat && c.lng;
    return `<section class="contact wrap" id="contact"><div class="ct-card rv">
      <div class="ct-copy"><img class="ct-logo" src="${esc(M.src(c.logo))}" alt=""><span class="eyebrow">${t("contact")}</span><h2 class="h2">${esc(L(c.name))}</h2>
        <ul class="ct-list">
          <li>${I("phone")}<span>${t("phone")}</span><a href="tel:${esc(c.phone.replace(/\s/g, ""))}" dir="ltr">${esc(c.phone)}</a></li>
          ${L(c.address) ? `<li>${I("pin")}<span>${t("location")}</span><b>${esc(L(c.address))}</b></li>` : ""}
          ${L(c.hours) ? `<li>${I("clock")}<span>${t("hours")}</span><b>${esc(L(c.hours))}</b></li>` : ""}
          <li>${I("truck")}<span>${t("delivery")}</span><b>${M.money(D.shop.delivery)} · ${esc(L(D.shop.deliveryNote))}</b></li>
        </ul>
        <div class="row-btns"><a class="btn btn-gold" target="_blank" rel="noopener" href="${esc(waHello())}">${I("wa")}${t("whatsapp")}</a>${c.mapUrl ? `<a class="btn btn-glass" target="_blank" rel="noopener" href="${esc(c.mapUrl)}">${I("pin")}${t("map")}</a>` : ""}</div>
        <div class="soc">${[["instagram", c.instagram], ["facebook", c.facebook], ["tiktok", c.tiktok]].filter((x) => x[1]).map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${k}">${I(k)}</a>`).join("")}</div></div>
      ${ll ? `<div class="ct-map"><iframe title="${t("location")}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(c.lat + "," + c.lng)}&z=16&hl=${M.lang === "en" ? "en" : "ar"}&output=embed"></iframe></div>` : ""}
    </div></section>`;
  }

  /* ================= legal pages (Iraq) ================= */
  const legalDocs = () => ((D.legal || {}).docs || []).filter((d) => d.on !== false);
  function legalPage() {
    const G = D.legal || {}, docs = legalDocs(), id = document.body.dataset.doc, d = docs.find((x) => x.id === id) || docs[0];
    if (!d) { $("#main").innerHTML = `<section class="wrap empty-s"><h1 class="h2">${t("coming")}</h1></section>`; return; }
    const c = D.company;
    $("#main").innerHTML = `<section class="pg-hero type lg-hero"><div class="wrap pg-c"><h1 class="display">${esc(L(d.title))}</h1><p class="lead">${esc(L(d.intro))}</p><p class="lg-date">${t("updated")}: <time>${esc(G.updated || "")}</time></p></div></section>
      <section class="legal wrap"><nav class="lg-nav" aria-label="${t("legal")}">${docs.map((x) => `<a href="${esc(x.id)}.html"${x.id === d.id ? ' aria-current="page"' : ""}>${esc(L(x.title))}</a>`).join("")}</nav>
        <article class="lg-doc">${(d.sections || []).map((x, i) => `<section class="lg-sec" id="s${i + 1}"><h2>${esc(L(x.h))}</h2>${String(L(x.p) || "").split(/\n+/).filter(Boolean).map((para) => /^[-•]\s*/.test(para) ? `<p class="lg-li">${esc(para.replace(/^[-•]\s*/, ""))}</p>` : `<p>${esc(para)}</p>`).join("")}</section>`).join("")}
          <aside class="lg-card"><h2>${t("legal_who")}</h2><p><b>${esc(L(G.owner) || L(c.name))}</b></p>${L(c.address) || L(G.address) ? `<p>${esc(L(c.address) || L(G.address))}</p>` : ""}<p>${t("phone")}: <a href="tel:${esc(c.phone.replace(/\s/g, ""))}" dir="ltr">${esc(c.phone)}</a></p><p><a class="btn btn-wa sm" target="_blank" rel="noopener" href="${esc(waHello())}">${I("wa")}${t("whatsapp")}</a></p></aside>
        </article></section>`;
  }

  /* ================= categories ================= */
  const catsOf = (g) => (D.categories || []).filter((c) => c.on !== false && c.gender === g);
  const inCat = (c) => visible().filter((p) => p.cat === c.gender && p.group === c.id);
  function catTile(c, href, cur) {
    const n = inCat(c).length;
    return `<a class="cat-t${n ? "" : " empty"}${cur ? " on" : ""}" href="${href}">
      <span class="cat-img">${c.cover ? `<img src="${esc(M.src(c.cover))}" alt="" loading="lazy">` : `<i class="cat-mono">${esc(M.plain(L(c.name)).slice(0, 1))}</i>`}</span>
      <span class="cat-txt"><b>${esc(M.plain(L(c.name)))}</b><small>${n ? `${n} ${t("items")}` : t("soon")}</small></span><span class="cat-go">${I("arrow", "flip")}</span></a>`;
  }
  function catsHome(C) {
    const gs = ["men", "women"].filter((g) => D.pages[g].on !== false && catsOf(g).length);
    if (!gs.length) return "";
    return `<section class="cats-s" id="cats">${secHead(C.title, C.sub, t("store"))}<div class="wrap cats-w">
      ${gs.map((g) => `<div class="cat-sec rv"><div class="cat-sh"><h3>${t("sec_" + g)}</h3><a href="shop.html#${g}" class="more">${t("browse")}${I("arrow", "flip")}</a></div><div class="cat-grid">${catsOf(g).map((c) => catTile(c, `shop.html#${g}/${encodeURIComponent(c.id)}`)).join("")}</div></div>`).join("")}
      <div class="row-btns center"><a class="btn btn-gold" href="shop.html">${esc(L(C.btn) || t("store"))}${I("arrow", "flip")}</a></div></div></section>`;
  }

  /* ================= store / men / women ================= */
  let sort = "def", saleOnly = false;
  function shopPage() {
    const fixed = page === "men" || page === "women";
    const P = fixed ? D.pages[page] : { title: D.shop.title, sub: D.shop.sub, banner: "", on: true };
    if (!P.on) { $("#main").innerHTML = `<section class="wrap empty-s"><h1 class="h2">${t("coming")}</h1></section>`; return; }
    const gens = ["men", "women"].filter((g) => D.pages[g].on !== false);
    const parse = () => { const m = /^#(men|women)(?:\/(.+))?$/.exec(location.hash); return m ? { g: m[1], c: m[2] ? decodeURIComponent(m[2]) : "" } : null; };
    let st = parse() || { g: fixed ? page : gens[0] || "men", c: "" };
    if (fixed) st.g = page;
    const hasSale = visible().some(M.onSale);
    $("#main").innerHTML = `<section class="pg-hero ${P.banner ? "has-img" : "type"} ${page}">${P.banner ? `<div class="pg-bg" style="background-image:url('${esc(M.src(P.banner))}')"></div>` : ""}<div class="pg-shade"></div>
      <div class="wrap pg-c"><span class="eyebrow">${esc(L(D.company.short))}</span><h1 class="display">${hl(L(P.title))}</h1><p class="lead">${esc(L(P.sub))}</p>
      <div class="pg-tags"><span>${I("truck")}${t("delivery_all")} · ${M.money(D.shop.delivery)}</span><span>${t("cod")}</span>${D.shop.sale && D.shop.sale.on ? `<span class="gold">${I("tag")}${esc(L(D.shop.sale.label))} −${+D.shop.sale.percent}%</span>` : ""}</div></div></section>
      <section class="wrap shop" id="shopTop">
        ${!fixed && gens.length > 1 ? `<div class="gtabs" role="tablist">${gens.map((g) => `<button role="tab" data-g="${g}"><span>${t("sec_" + g)}</span></button>`).join("")}</div>` : ""}
        <div class="cat-grid sm" id="catBox"></div>
        <div class="shop-bar"><div class="cat-head" id="catHead"></div>
          <div class="bar-end">${hasSale ? `<label class="sale-t"><input type="checkbox" id="saleOnly" ${saleOnly ? "checked" : ""}><span>${t("sale_only")}</span></label>` : ""}<span id="cnt"></span><label class="sel">${t("sort")}<select id="sort"><option value="def">${t("sort_def")}</option><option value="low">${t("sort_low")}</option><option value="high">${t("sort_high")}</option></select></label></div></div>
        <div id="shelfBox"></div></section>${contact()}`;
    const draw = (jump) => {
      $$("[data-g]").forEach((b) => b.classList.toggle("on", b.dataset.g === st.g));
      const cats = catsOf(st.g), cur = cats.find((c) => c.id === st.c);
      const all = visible().filter((p) => p.cat === st.g);
      $("#catBox").innerHTML = cats.length ? `<a class="cat-t all${cur ? "" : " on"}" href="#${st.g}"><span class="cat-img"><i class="cat-mono">${I("grid")}</i></span><span class="cat-txt"><b>${t("cat_all")}</b><small>${all.length} ${t("items")}</small></span></a>` + cats.map((c) => catTile(c, `#${st.g}/${encodeURIComponent(c.id)}`, c.id === st.c)).join("") : "";
      $("#catHead").innerHTML = cur ? `<button class="back-c" id="backC">${I("right", "flip-rtl")}<span>${t("back_cats")}</span></button><h2>${esc(M.plain(L(cur.name)))}</h2>` : `<h2>${t("sec_" + st.g)}</h2>`;
      let list = cur ? all.filter((p) => p.group === cur.id) : all;
      if (saleOnly) list = list.filter(M.onSale);
      if (sort !== "def") list = list.slice().sort((a, b) => (M.price(a).now - M.price(b).now) * (sort === "low" ? 1 : -1));
      $("#cnt").textContent = `${list.length} ${t("items")}`;
      $("#shelfBox").innerHTML = list.length ? shelf(list) : st.g === "women" && !all.length ? `<div class="empty-s"><div class="mono">${esc((L(D.company.short) || "M").slice(0, 1))}</div><h2 class="h2">${t("coming")}</h2><p>${esc(L(D.pages.women.empty))}</p><a class="btn btn-gold" target="_blank" rel="noopener" href="${esc(waHello())}">${I("wa")}${t("ask_wa")}</a></div>` : `<p class="empty-s">${cur && !inCat(cur).length ? t("soon") : t("no_items")}</p>`;
      const bk = $("#backC"); if (bk) bk.onclick = () => { location.hash = "#" + st.g; };
      motion();
      if (jump) { const y = $("#shopTop").getBoundingClientRect().top + scrollY - 96; scrollTo({ top: y, behavior: "smooth" }); }
    };
    $$("[data-g]").forEach((b) => (b.onclick = () => { st = { g: b.dataset.g, c: "" }; history.replaceState(null, "", "#" + st.g); draw(); }));
    window.onhashchange = () => { if (!document.getElementById("catBox")) return; const p = parse(); if (p) { st = fixed ? { g: page, c: p.c } : p; draw(true); } };
    const so = $("#saleOnly"); if (so) so.onchange = (e) => { saleOnly = e.target.checked; draw(); };
    $("#sort").value = sort; $("#sort").onchange = (e) => { sort = e.target.value; draw(); };
    draw(!!parse());
    const m = /^#p-(.+)$/.exec(location.hash); if (m) setTimeout(() => openProduct(decodeURIComponent(m[1])), 350);
  }

  /* ================= spotlight product stage (shoe reel) ================= */
  const stockOf = (p, s) => (p.track && p.stock ? Number(p.stock[s] || 0) : null);
  function sizeBtns(p) { return sizesOf(p).map((s) => { const n = stockOf(p, s), out = n !== null && n <= 0; return `<button data-s="${esc(s)}"${out ? ` disabled class="out" title="${t("size_out")}"` : ""}>${esc(s)}</button>`; }).join(""); }
  function lowNote(btn, p) {
    const box = btn.parentElement; let n = box.nextElementSibling; if (!n || !n.classList.contains("low-n")) { n = document.createElement("small"); n.className = "low-n"; box.after(n); }
    const k = stockOf(p, btn.dataset.s), S = D.shop.stock || {}; n.textContent = k !== null && S.showLow !== false && k > 0 && k <= (Number(S.low) || 2) ? t("left_n").replace("{n}", k) : "";
  }
  function sizesOf(p) { return (p.sizes && p.sizes.length ? p.sizes : p.cat === "women" ? D.shop.womenSizes : D.shop.sizes) || []; }
  function openProduct(id, ids, focusOrder) {
    let list = (ids && ids.length ? ids : null) || ((document.querySelector(".shelf") && document.querySelector(".shelf").dataset.ids) || "").split(",").filter(Boolean);
    list = list.map((x) => D.products.find((p) => p.id === x)).filter((p) => p && p.on !== false);
    if (!list.some((p) => p.id === id)) { const p = D.products.find((x) => x.id === id); if (!p) return; list = [p, ...visible().filter((x) => x.id !== id && x.cat === p.cat)]; }
    let cur = list.findIndex((p) => p.id === id), st = { size: null, qty: 1, img: 0 };
    const anim = on("spotlight");
    const el = layer(`<div class="spot ${anim ? "" : "still"}" role="dialog" aria-modal="true">
      <div class="sp-glow"></div>
      <button class="x" data-close aria-label="${t("close")}">${I("x")}</button>
      <div class="sp-stage" id="spStage"><div class="sp-track" id="spTrack">${list.map((p, i) => `<button class="sp-item" data-k="${i}" aria-label="${esc(M.plain(L(p.name)))}"><img src="${esc(M.src((p.images || [])[0] || ""))}" alt="" draggable="false"></button>`).join("")}</div>
        <div class="sp-plinth"><i></i></div></div>
      ${list.length > 1 ? `<button class="sp-nav prev" id="spPrev" aria-label="${t("prev")}">${I("left", "flip-rtl")}</button><button class="sp-nav next" id="spNext" aria-label="${t("next")}">${I("right", "flip-rtl")}</button>` : ""}
      <div class="sp-head" id="spHead"></div>
      <div class="sp-panel" id="spPanel"></div>
      <div class="sp-thumbs" id="spThumbs"></div></div>`, "spotl");
    const track = $("#spTrack", el), items = $$(".sp-item", track);
    function place() {
      const n = list.length;
      items.forEach((it, i) => {
        let k = i - cur; if (k > n / 2) k -= n; if (k < -n / 2) k += n;
        it.style.setProperty("--k", k); it.classList.toggle("cur", k === 0); it.style.visibility = Math.abs(k) > 2 ? "hidden" : "";
        it.tabIndex = k === 0 ? -1 : 0;
      });
    }
    function info() {
      const p = list[cur], pr = M.price(p), imgs = p.images || [];
      M.track("view", { id: p.id });
      st = { size: null, qty: 1, img: 0 };
      $("#spHead", el).innerHTML = `<small>${esc(L(D.company.short))} · ${t(p.cat)}</small><h2>${esc(M.plain(L(p.name)))}</h2>${flags(p)}<p>${esc(L(p.desc))}</p>`;
      const sibs = visible().filter((x) => x.cat === p.cat && x.color);
      $("#spPanel", el).innerHTML = `<div class="sp-price">${priceHtml(p, "big")}${pr.show && pr.pct ? `<span class="save">${t("save_pct")} ${M.money(pr.was - pr.now)}</span>` : ""}</div>
        ${sibs.length > 1 ? `<div class="lbl">${t("other_colors")}</div><div class="sw-row">${sibs.map((x) => `<button class="sw${x.id === p.id ? " on" : ""}" style="--c:${esc(x.color)}" data-sib="${esc(x.id)}" title="${esc(M.plain(L(x.name)))}"></button>`).join("")}</div>` : ""}
        ${p.soldOut ? `<div class="sold">${t("sold_out")}</div><a class="btn btn-glass full" target="_blank" rel="noopener" href="${esc(waHello())}">${I("wa")}${t("ask_wa")}</a>` : `
        <div class="lbl">${t("size")}</div><div class="sizes" id="spSizes">${sizeBtns(p)}</div>
        <div class="sp-row"><div class="qty"><button data-q="1" aria-label="+">${I("plus")}</button><span id="spQ">1</span><button data-q="-1" aria-label="−">${I("minus")}</button></div><button class="btn btn-line grow" id="spAdd">${I("bag")}${t("add_bag")}</button></div>
        ${on("slideOrder") ? `<div class="slide" id="slide"><span class="sl-fill"></span><span class="sl-txt">${t("slide_order")}</span><button class="sl-knob" id="slKnob" aria-label="${t("order_wa")}">${I("wa")}</button></div>` : `<button class="btn btn-wa full" id="spWa">${I("wa")}${t("order_wa")}</button>`}
        <div class="sp-sum" id="spSum"></div>`}`;
      $("#spThumbs", el).innerHTML = imgs.length > 1 ? imgs.map((u, i) => `<button data-im="${i}" class="${i ? "" : "on"}"><img src="${esc(M.src(u))}" alt=""></button>`).join("") : "";
      items.forEach((it, i) => { const im = $("img", it); im.src = M.src((list[i].images || [])[0] || ""); });
      sum(); bind();
    }
    function sum() {
      const p = list[cur], pr = M.price(p), q = $("#spQ", el), box = $("#spSum", el); if (q) q.textContent = st.qty;
      if (!box) return; const d = Number(D.shop.delivery) || 0;
      box.innerHTML = pr.show ? `<div><span>${t("price")} × ${st.qty}</span><b>${M.money(pr.now * st.qty)}</b></div><div><span>${t("delivery")}</span><b>${M.money(d)}</b></div><div class="tot"><span>${t("total")}</span><b>${M.money(pr.now * st.qty + d)}</b></div><p>${t("cod")}</p>`
        : `<div><span>${t("delivery")}</span><b>${M.money(d)}</b></div><p>${t("cod")}</p>`;
    }
    const need = () => { if (st.size) return false; const z = $("#spSizes", el); if (z) { z.classList.remove("shake"); void z.offsetWidth; z.classList.add("shake"); } toast(t("size_first")); return true; };
    const order = () => { if (need()) return false; const p = list[cur]; M.openWa(M.productText(p, st.size, st.qty), { src: "product", id: p.id }); return true; };
    function bind() {
      $$("[data-sib]", el).forEach((b) => (b.onclick = () => { const k = list.findIndex((p) => p.id === b.dataset.sib); if (k >= 0) go(k); else { closeLayer(true); openProduct(b.dataset.sib); } }));
      $$("#spSizes button", el).forEach((b) => (b.onclick = () => { st.size = b.dataset.s; $$("#spSizes button", el).forEach((x) => x.classList.toggle("on", x === b)); lowNote(b, list[cur]); }));
      $$("[data-q]", el).forEach((b) => (b.onclick = () => { st.qty = clamp(st.qty + +b.dataset.q, 1, 20); sum(); }));
      $$("[data-im]", el).forEach((b) => (b.onclick = () => { st.img = +b.dataset.im; $("img", items[cur]).src = M.src(list[cur].images[st.img]); $$("[data-im]", el).forEach((x) => x.classList.toggle("on", x === b)); }));
      const add = $("#spAdd", el); if (add) add.onclick = () => { if (need()) return; M.bag.add(list[cur].id, st.size, st.qty); toast(t("added")); };
      const wa = $("#spWa", el); if (wa) wa.onclick = order;
      const sl = $("#slide", el); if (sl) slider(sl, order);
    }
    function slider(sl, done) {
      const knob = $("#slKnob", sl), fill = $(".sl-fill", sl), rtl = document.documentElement.dir === "rtl";
      let d = null, max = 0, x = 0;
      const setX = (v) => { x = clamp(v, 0, max); knob.style.transform = `translateX(${rtl ? -x : x}px)`; fill.style.width = x + knob.offsetWidth + "px"; sl.classList.toggle("near", x > max * 0.8); };
      const reset = () => { knob.style.transition = fill.style.transition = "all .35s cubic-bezier(.2,.8,.2,1)"; setX(0); setTimeout(() => (knob.style.transition = fill.style.transition = ""), 360); };
      knob.addEventListener("pointerdown", (e) => { max = sl.clientWidth - knob.offsetWidth - 8; d = { s: e.clientX, x }; knob.setPointerCapture(e.pointerId); sl.classList.add("drag"); });
      knob.addEventListener("pointermove", (e) => { if (!d) return; const dx = (e.clientX - d.s) * (rtl ? -1 : 1); setX(d.x + dx); });
      const up = () => { if (!d) return; const moved = Math.abs(x - d.x); d = null; sl.classList.remove("drag");
        if (x >= max * 0.86) { setX(max); sl.classList.add("done"); const ok = done(); setTimeout(() => { sl.classList.remove("done"); reset(); }, ok ? 1400 : 250); }
        else if (moved < 4) { if (done()) { sl.classList.add("done"); setTimeout(() => sl.classList.remove("done"), 1200); } reset(); } else reset(); };
      knob.addEventListener("pointerup", up); knob.addEventListener("pointercancel", up);
      knob.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); done(); } });
    }
    function go(k) { const n = list.length; cur = ((k % n) + n) % n; place(); info(); }
    place(); info();
    items.forEach((it) => (it.onclick = () => { const k = +it.dataset.k; if (k !== cur) go(k); }));
    const pv = $("#spPrev", el), nx = $("#spNext", el);
    if (pv) pv.onclick = () => go(cur - 1); if (nx) nx.onclick = () => go(cur + 1);
    let sx = null; const stage = $("#spStage", el);
    stage.addEventListener("pointerdown", (e) => (sx = e.clientX));
    stage.addEventListener("pointerup", (e) => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) go(cur + ((dx < 0) !== (document.documentElement.dir === "rtl") ? 1 : -1)); });
    el.addEventListener("keydown", (e) => { const r = document.documentElement.dir === "rtl"; if (e.key === "ArrowRight") go(cur + (r ? -1 : 1)); if (e.key === "ArrowLeft") go(cur + (r ? 1 : -1)); });
    if (focusOrder) setTimeout(() => { const z = $("#spSizes", el); z && z.scrollIntoView({ block: "center", behavior: "smooth" }); }, 400);
  }

  /* ================= bag ================= */
  function bagBadge() { const n = M.bag.count(), b = $("#bagN"); if (!b) return; b.textContent = n || ""; b.classList.toggle("on", n > 0); }
  document.addEventListener("mm:bag", () => { bagBadge(); const b = $("#bagN"); if (b) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); } });
  function openBag() {
    const el = layer(`<aside class="drawer" role="dialog" aria-modal="true" aria-label="${t("bag")}"><div class="dr-h"><h3>${t("bag")}</h3><button class="x" data-close aria-label="${t("close")}">${I("x")}</button></div><div class="dr-list" id="drList"></div>
      <form class="dr-form" id="drForm" novalidate>
        <input name="name" placeholder="${t("your_name")}" autocomplete="name">
        <input name="phone" placeholder="${t("your_phone")} (07xxxxxxxxx)" inputmode="tel" autocomplete="tel" dir="ltr">
        <select name="gov"><option value="">${t("choose_gov")}</option>${(M.GOVS[M.lang] || M.GOVS.ar).map((g) => `<option>${esc(g)}</option>`).join("")}</select>
        <input name="addr" placeholder="${t("address")}">
        <textarea name="note" rows="2" placeholder="${t("note")}"></textarea>
        <div class="dr-sum" id="drSum"></div><p class="err" id="drErr" hidden></p>
        <p class="dr-agree">${t("agree_pre")} <a href="terms.html">${t("terms")}</a> · <a href="returns.html">${t("returns")}</a> · <a href="privacy.html">${t("privacy")}</a></p><button class="btn btn-wa full" type="submit">${I("wa")}${t("send_order")}</button><p class="hint">${t("cod")}</p></form></aside>`, "drawer");
    const draw = () => {
      const items = M.bag.items();
      $("#drList", el).innerHTML = items.length ? items.map((x, i) => { const p = D.products.find((q) => q.id === x.id), pr = M.price(p);
        return `<div class="it"><img src="${esc(M.src((p.images || [])[0] || ""))}" alt=""><div><h4>${esc(M.plain(L(p.name)))}</h4><small>${t("size")} ${esc(x.size)}${pr.show ? ` · ${M.money(pr.now)}` : ""}</small>
          <div class="qty sm"><button data-iq="${i}" data-d="1">${I("plus")}</button><span>${x.qty}</span><button data-iq="${i}" data-d="-1">${I("minus")}</button></div></div><button class="rm" data-rm="${i}">${t("remove")}</button></div>`; }).join("")
        : `<div class="dr-empty">${I("bag")}<b>${t("bag_empty")}</b><span>${t("bag_empty_sub")}</span></div>`;
      $("#drForm", el).hidden = !items.length;
      const s = M.bag.sub(), d = Number(D.shop.delivery) || 0, priced = M.bag.priced();
      $("#drSum", el).innerHTML = priced ? `<div><span>${t("subtotal")}</span><b>${M.money(s)}</b></div><div><span>${t("delivery")}</span><b>${M.money(d)}</b></div><div class="tot"><span>${t("total")}</span><b>${M.money(s + d)}</b></div>` : `<div><span>${t("delivery")}</span><b>${M.money(d)}</b></div>`;
      $$("[data-rm]", el).forEach((b) => (b.onclick = () => { M.bag.remove(+b.dataset.rm); draw(); }));
      $$("[data-iq]", el).forEach((b) => (b.onclick = () => { const it = M.bag.items()[+b.dataset.iq]; M.bag.setQty(+b.dataset.iq, it.qty + +b.dataset.d); draw(); }));
    };
    draw();
    $("#drForm", el).onsubmit = (e) => {
      e.preventDefault();
      const f = e.target, d = Object.fromEntries(new FormData(f)), phone = (d.phone || "").replace(/[^\d+]/g, ""), bad = [];
      if (!d.name.trim()) bad.push("name");
      if (!/^(\+?964|0)?7\d{9}$/.test(phone)) bad.push("phone");
      if (!d.gov) bad.push("gov");
      if (!d.addr.trim()) bad.push("addr");
      $$("input,select", f).forEach((x) => x.classList.toggle("bad", bad.includes(x.name)));
      const er = $("#drErr", el);
      if (bad.length) { er.hidden = false; er.textContent = bad.length === 1 && bad[0] === "phone" ? t("phone_err") : t("form_err"); return; }
      er.hidden = true;
      const items = M.bag.items(), s = M.bag.sub(), dl = Number(D.shop.delivery) || 0, priced = M.bag.priced();
      const lines = [M.fill(L(D.whatsapp.cartIntro), { company: L(D.company.name) }), ""];
      items.forEach((x, i) => { const p = D.products.find((q) => q.id === x.id), pr = M.price(p); lines.push(`${i + 1}. ${M.plain(L(p.name))} · ${t("size")} ${x.size} × ${x.qty}${pr.show ? ` = ${M.money(pr.now * x.qty)}` : ""}`); });
      lines.push("");
      if (priced) lines.push(`${t("subtotal")}: ${M.money(s)}`, `${t("delivery")}: ${M.money(dl)}`, `${t("total")}: ${M.money(s + dl)}`, "");
      else lines.push(`${t("delivery")}: ${M.money(dl)}`, "");
      lines.push(`${t("your_name")}: ${d.name.trim()}`, `${t("your_phone")}: ${phone}`, `${t("gov")}: ${d.gov}`, `${t("address")}: ${d.addr.trim()}`);
      if (d.note.trim()) lines.push(`${t("note")}: ${d.note.trim()}`);
      lines.push("", t("cod"));
      M.openWa(lines.join("\n"), { src: "bag", n: items.length });
      M.bag.save([]); closeLayer(); toast(t("order_ready"));
    };
  }

  /* ================= layers, toast, motion ================= */
  let lastFocus;
  function layer(html, kind) {
    closeLayer(true); lastFocus = document.activeElement;
    const box = $("#layer"); box.innerHTML = `<div class="lay${kind ? " lay-" + kind : ""}"><div class="scrim" data-close></div>${html}</div>`;
    document.body.classList.add("locked"); document.documentElement.classList.add("locked");
    const el = box.firstElementChild;
    $$("[data-close]", el).forEach((b) => (b.onclick = () => closeLayer()));
    requestAnimationFrame(() => el.classList.add("in")); setTimeout(() => el.classList.add("in"), 60);
    const x = $(".x", el); x && x.focus({ preventScroll: true });
    return el;
  }
  function closeLayer(now) {
    const el = $("#layer .lay"); if (!el) return;
    document.body.classList.remove("locked"); document.documentElement.classList.remove("locked");
    if (now) { el.remove(); return; }
    el.classList.remove("in"); setTimeout(() => el.remove(), 400);
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeLayer(); });
  let tt;
  function toast(s) { let el = $("#toast"); if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); } el.textContent = s; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 2800); }

  function delegates() {
    if (delegates.done) return; delegates.done = true;
    $("#main").addEventListener("click", (e) => {
      if (e.target.closest(".ring-meta")) return;
      const o = e.target.closest("[data-open]"), w = e.target.closest("[data-wa]");
      const ids = (el) => { const s = el.closest(".shelf"); return s ? s.dataset.ids.split(",") : null; };
      if (o) openProduct(o.dataset.open, ids(o));
      if (w) openProduct(w.dataset.wa, ids(w), true);
    });
  }
  let io;
  function motion() {
    io && io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$(".rv:not(.in), .h2:not(.in), .display:not(.in)").forEach((el) => io.observe(el));
    const hdr = $("#hdr"), cta = $(".cta-bg");
    const onS = () => {
      hdr.classList.toggle("solid", scrollY > 40 || page !== "home");
      if (cta) { const r = cta.parentElement.getBoundingClientRect(); cta.style.transform = `translateY(${(r.top / innerHeight) * -60}px) scale(1.12)`; }
    };
    removeEventListener("scroll", window.__onS || onS); window.__onS = onS;
    addEventListener("scroll", onS, { passive: true }); onS();
  }

  function render() {
    const doc = legalDocs().find((d) => d.id === document.body.dataset.doc);
    const titles = { home: L(D.company.tagline), shop: t("shop"), men: t("men"), women: t("women"), legal: doc ? L(doc.title) : t("legal") };
    document.title = L(D.company.name) + " | " + (titles[page] || "");
    D.products.forEach((p) => { if (p.track && p.stock) { const sz = sizesOf(p); if (sz.length && sz.every((x) => Number(p.stock[x] || 0) <= 0)) p.soldOut = true; } });
    header(); footer(); waFloat();
    if (page === "home") home(); else if (page === "legal") legalPage(); else shopPage();
    delegates(); motion();
  }
  document.addEventListener("mm:lang", () => { const y = scrollY; closeLayer(true); render(); scrollTo(0, y); });
  intro();
  /* smooth scrolling (Lenis); panels and drawers keep their own native scroll */
  (function smooth() {
    if (!window.Lenis || window.__lenis) return;
    const l = new Lenis({ lerp: 0.11, prevent: (n) => !!(n && n.closest && n.closest('.lay, .drawer, .nav, .rl-card, [data-lenis-prevent]')) });
    window.__lenis = l;
    const loop = (tm) => { l.raf(tm); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
    let locked = false;
    new MutationObserver(() => { const now = document.documentElement.classList.contains('locked'); if (now !== locked) { locked = now; now ? l.stop() : l.start(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href^="#"], a[href^="index.html#"]'); if (!a) return; const h = a.getAttribute('href').replace('index.html', ''); const el = h.length > 1 && document.querySelector(h); if (el) { e.preventDefault(); l.scrollTo(el, { offset: -70 }); } });
  })();
  render();
  if (location.hash === "#contact" || location.hash === "#showroom") setTimeout(() => { const c = $(location.hash); c && c.scrollIntoView(); }, 250);
})();
