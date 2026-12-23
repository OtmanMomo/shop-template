/* ==========================================================================
   مطعم أزور — سكريبت
   كلشي اللي كتبدلو ملي تسلّم الموقع لصاحب المطعم كاين فـ SITE تحت.
   ========================================================================== */

const SITE = {
  brand: {
    name: "مطعم أزور",
    short: "أزور",
    latin: "AZOUR",
    category: "مطعم · مشاوي وسمك",
    area: "أنزا · أكادير",
    tagline: "مشاوي على الفحم، سمك طازج من ميناء أكادير، وأطباق مغربية بحال الدار.",
    heroScript: "ليلة رأس السنة"
  },

  demo: {
    show: true,
    bar: "نموذج تجريبي · الاسم والأسعار والعروض والأرقام وهمية",
    foot: "نموذج تجريبي — الاسم والأسعار والعروض والأرقام وهمية."
  },

  contact: {
    phoneDisplay: "06 00 00 00 00",
    phone: "+212600000000",
    whatsapp: "+212600000000",
    whatsappText: "السلام عليكم، بغيت نسول على المنيو / نحجز طاولة.",
    address: "شارع محمد الخامس، حي الداخلة، أكادير",
    mapQuery: "Boulevard Mohammed V, Agadir, Morocco"
  },

  hours: [
    { label: "الاثنين – الخميس", time: "12:00 – 15:00 · 19:00 – 23:30", days: [1, 2, 3, 4] },
    { label: "الجمعة",           time: "12:00 – 15:00 · 19:00 – 00:00", days: [5] },
    { label: "السبت والأحد",     time: "12:00 – 00:00",                 days: [6, 0] }
  ],

  /* الخدمات */
  services: [
    { icon: "plate",    title: "في المطعم",        desc: "قاعة داخلية وطيراس، 40 بلاصة." },
    { icon: "bag",      title: "للطلب الخارجي",     desc: "طلبك واجد فـ 20 دقيقة." },
    { icon: "scooter",  title: "توصيل داخل أكادير", desc: "من أنزا حتى المدينة." },
    { icon: "group",    title: "حجز مجموعات",       desc: "مناسبات صغيرة وأعياد." }
  ],

  /* --------------------------------------------------------------------------
     عروض رأس السنة — بدّل هاد البلوك كامل.
     كل عرض: title, tag (اختياري), price, unit, includes[], waText.
     -------------------------------------------------------------------------- */
  offers: {
    show: true,
    badge: "31 دجنبر",
    title: "عروض رأس السنة",
    sub: "ثلاث صيغ للعيد، والحجز كيتأكد فواتساب.",
    note: "الحجز قبل 28 دجنبر · العدد محدود",
    items: [
      {
        title: "عشاء رأس السنة",
        tag: "الأكثر طلباً",
        price: "350",
        unit: "د.م / للشخص",
        includes: ["مقبلات مشكلة + طبق رئيسي", "حلوة + قهوة", "مشروب ترحيبي"],
        waText: "السلام عليكم، بغيت نحجز عشاء رأس السنة (350 د.م للشخص)."
      },
      {
        title: "ليلة العائلة",
        tag: "",
        price: "900",
        unit: "د.م / 4 أشخاص",
        includes: ["4 أطباق رئيسية + سلطات", "حلويات + أتاي", "طاولة عائلية قريبة من النافذة"],
        waText: "السلام عليكم، بغيت نحجز عرض ليلة العائلة لـ4 أشخاص (900 د.م)."
      },
      {
        title: "طلبية الدار",
        tag: "توصيل مجاني",
        price: "450",
        unit: "د.م / 6 أشخاص",
        includes: ["مشاوي مشكلة + 3 سلطات", "خبز وحلويات", "التوصيل مجاني داخل أكادير"],
        waText: "السلام عليكم، بغيت نطلب عرض طلبية الدار لـ6 أشخاص (450 د.م)."
      }
    ]
  },

  menuSub: "الأسعار بالدرهم المغربي، والمنيو كيتبدل مع الموسم.",

  menu: [
    { group: "مقبلات", items: [
      { name: "سلطة مغربية", desc: "طماطم، بصل، فليفلة", price: "25" },
      { name: "زعلوك", desc: "باذنجان بالثوم والكمون", price: "20" },
      { name: "بريوات بالجبن", desc: "4 قطع", price: "30" },
      { name: "حريرة", desc: "طبق ساخن", price: "18" }
    ]},
    { group: "أطباق رئيسية", items: [
      { name: "طاجين دجاج بالليمون", desc: "مع الزيتون والخبز", price: "65" },
      { name: "طاجين كفتة", desc: "بالبيض والطماطم", price: "55" },
      { name: "سمك مشرمل", desc: "حسب صيد اليوم", price: "75" },
      { name: "كسكس الجمعة", desc: "بالخضر واللحم", price: "70" }
    ]},
    { group: "مشاوي", items: [
      { name: "مشاوي مشكلة", desc: "لحم، دجاج، كفتة، كبد", price: "110" },
      { name: "دجاج مشرمل", desc: "نص دجاجة على الفحم", price: "60" },
      { name: "كفتة مشوية", desc: "مع أرز أو بطاطس", price: "65" },
      { name: "كبد مشرمل", desc: "مع سلطة", price: "55" }
    ]},
    { group: "حلويات", items: [
      { name: "كعب غزال", desc: "القطعة", price: "20" },
      { name: "بسطيلة بالحليب", desc: "القطعة", price: "25" },
      { name: "حلوة اللوز", desc: "القطعة", price: "18" }
    ]},
    { group: "مشروبات", items: [
      { name: "أتاي بالنعناع", desc: "براد صغير", price: "15" },
      { name: "عصير برتقال طازج", desc: "معصور في المكان", price: "18" },
      { name: "قهوة", desc: "إسبريسو ولا نص نص", price: "12" },
      { name: "ماء معدني", desc: "قنينة صغيرة", price: "6" }
    ]}
  ]
};

/* ==========================================================================
   من هنا لتحت: الكود. ما تحتاجش تبدلو.
   ========================================================================== */
(function () {
  "use strict";

  const COLORS = ["#F4C95D", "#E11D48", "#7C3AED", "#22D3EE", "#F59E0B", "#FF6B9D"];
  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const el = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const waDigits = SITE.contact.whatsapp.replace(/[^\d]/g, "");
  const waLink = (text) => "https://wa.me/" + waDigits + "?text=" + encodeURIComponent(text || SITE.contact.whatsappText);
  const telHref = "tel:" + SITE.contact.phone.replace(/\s/g, "");
  const mapHref = "https://maps.google.com/?q=" + encodeURIComponent(SITE.contact.mapQuery);
  const ICONS = {
    plate:   '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/></svg>',
    bag:     '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9.2 8V6.4a2.8 2.8 0 0 1 5.6 0V8"/></svg>',
    scooter: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="17" r="2.6"/><circle cx="18" cy="17" r="2.6"/><path d="M8.6 17h6.8M15 17l-1.6-9H10"/></svg>',
    group:   '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9.5" cy="9" r="3"/><circle cx="16.5" cy="10.5" r="2.3"/><path d="M4.2 19c0-2.9 2.4-5.2 5.3-5.2s5.3 2.3 5.3 5.2M14.6 19c0-1.9.7-3.2 1.9-3.7"/></svg>'
  };
  const ICON_WA = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="currentColor"><path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.6-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.7-.8c.1-.2.1-.3 0-.5l-.7-1.6c-.1-.3-.3-.3-.5-.3h-.5c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1 0 1.3.9 2.5 1 2.7.1.2 1.7 2.7 4.2 3.7 2 .8 2.5.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1-.1-.2-.2-.3-.2z"/></svg>';

  /* ============ 1) الشرارات: كانفاس فوق الصفحة (نفس تقنية ملفك) ============ */
  const canvas = el("sparks");
  const ctx = canvas.getContext("2d");
  let sparks = [];
  let wind = 0;
  let pointerX = 0.5;
  let raf = 0;

  function makeSpark(anywhere) {
    return {
      x: rand(0, window.innerWidth),
      y: anywhere ? rand(0, window.innerHeight) : window.innerHeight + rand(4, 24),
      r: rand(0.6, 2.6),
      speed: rand(0.22, 1.05),
      drift: rand(0, Math.PI * 2),
      opacity: rand(0.25, 0.9),
      c: pick(["255,222,150", "255,176,120", "255,120,150"])
    };
  }

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // نقي فالتليفون ماشي مغبش
    // عدد الندف محدود بالعرض باش ما يخنقش تيليفون ضعيف
    const count = Math.min(180, Math.floor(window.innerWidth / 6));
    sparks = Array.from({ length: count }, () => makeSpark(true));
  }

  function drawSparks() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    wind += ((pointerX - 0.5) * 1.4 - wind) * 0.02; // الريح كتبع الماوس بالـ lerp
    for (const f of sparks) {
      f.drift += 0.01;
      f.y -= f.speed * (f.r / 2 + 0.5);          // الشرارة كتطلع
      f.x += Math.sin(f.drift) * 0.45 + wind;
      if (f.y < -10) Object.assign(f, makeSpark(false));
      if (f.x > window.innerWidth + 5) f.x = -5;
      if (f.x < -5) f.x = window.innerWidth + 5;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + f.c + "," + f.opacity + ")";
      ctx.fill();
    }
    raf = requestAnimationFrame(drawSparks);
  }

  resizeCanvas();
  if (reduceMotion) {
    // بلا حركة: نرسمو سطرة وحدة ونسكتو
    for (const f of sparks) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + f.c + "," + f.opacity + ")";
      ctx.fill();
    }
  } else {
    drawSparks();
  }

  window.addEventListener("resize", () => {
    cancelAnimationFrame(raf);
    resizeCanvas();
    if (!reduceMotion) drawSparks();
    buildAllStrings();
  });
  window.addEventListener("mousemove", (e) => (pointerX = e.clientX / window.innerWidth));
  window.addEventListener("touchmove", (e) => {
    if (e.touches[0]) pointerX = e.touches[0].clientX / window.innerWidth;
  }, { passive: true });

  /* ============ 2) النجوم ============ */
  const starBox = el("stars");
  for (let i = 0; i < 90; i++) {
    const s = document.createElement("span");
    s.className = "star";
    const size = rand(1, 2.6);
    s.style.width = s.style.height = size + "px";
    s.style.left = rand(0, 100) + "%";
    s.style.top = rand(0, 62) + "%";
    s.style.setProperty("--d", rand(2, 5) + "s");
    s.style.setProperty("--delay", rand(0, 5) + "s");
    starBox.appendChild(s);
  }

  /* ============ 3) سلاسل الضو: هندسة محسوبة ماشي عشوائية ============
     كل صف عندو [الارتفاع y، نصف العرض half]، والبلاصة كتتحسب بالرياضيات،
     و sin كيدير الانحناء (sag) بحال حبل معلّق. */
  function buildString(box, rows, opts) {
    if (!box) return;
    const o = opts || {};
    const w = box.clientWidth || 300;
    box.innerHTML = "";
    rows.forEach(([y, halfRaw], ri) => {
      const half = Math.min(halfRaw, w / 2 - 8);
      const n = Math.max(3, Math.round(half / 15));
      for (let i = 0; i < n; i++) {
        const b = document.createElement("span");
        b.className = "bulb";
        const t = (i + 0.5) / n;
        const x = -half + 2 * half * t;
        const sag = Math.sin(t * Math.PI) * (o.sag == null ? 9 : o.sag);
        b.style.transform = "translate(" + x.toFixed(1) + "px," + (y + sag).toFixed(1) + "px)";
        b.style.setProperty("--c", COLORS[(i + ri) % COLORS.length]);
        b.style.setProperty("--t", rand(1.4, 2.8).toFixed(2) + "s");
        b.style.setProperty("--delay", rand(0, 2).toFixed(2) + "s");
        box.appendChild(b);
      }
    });
  }

  function buildAllStrings() {
    buildString(el("festoon"), [[0, 168], [22, 196]], { sag: 13 });
    const line = (box, half) => buildString(box, [[6, half]], { sag: 11 });
    line(el("offerString"), 180);
    line(el("serviceString"), 170);
    line(el("menuString"), 170);
  }

  /* ============ 4) رأس السنة: العام كيتبدل بوحدو ============ */
  function nextNewYear() {
    const now = new Date();
    return now.getFullYear() + 1; // دايمن 1 يناير اللي جاي
  }
  let year = nextNewYear();
  let target = new Date(year, 0, 1, 0, 0, 0).getTime();

  function applyYear() {
    document.querySelectorAll(".year").forEach((n) => (n.textContent = year));
    el("eyebrow").textContent = SITE.brand.area + " · رأس السنة " + year;
  }

  /* ============ 5) العدّاد: ما كنكتبوش فـ DOM إلا ملي كتبدل القيمة ============ */
  const units = { d: el("d"), h: el("h"), m: el("m"), s: el("s") };

  function setUnit(node, value) {
    const v = String(value).padStart(2, "0");
    if (node.textContent !== v) {
      node.textContent = v;
      node.classList.remove("tick");
      void node.offsetWidth; // إعادة تشغيل الأنيماسيون
      node.classList.add("tick");
    }
  }

  function tick() {
    const y = nextNewYear();
    if (y !== year) { // إلا بقا الموقع محلول وعبر العام، كيدور بوحدو
      year = y;
      target = new Date(year, 0, 1, 0, 0, 0).getTime();
      applyYear();
    }
    const diff = Math.max(0, target - Date.now());
    setUnit(units.d, Math.floor(diff / 864e5));
    setUnit(units.h, Math.floor((diff / 36e5) % 24));
    setUnit(units.m, Math.floor((diff / 6e4) % 60));
    setUnit(units.s, Math.floor((diff / 1e3) % 60));
  }

  /* ============ 6) الصوت: Web Audio بلا ملفات ============ */
  let audioOn = false;
  let audioCtx = null;
  const soundBtn = el("soundBtn");
  const soundLabel = el("soundLabel");
  const NOTES = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];

  function chime() {
    if (!audioOn || !audioCtx) return;
    const now = audioCtx.currentTime;
    const freq = pick(NOTES);
    [1, 2.01].forEach((mult, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq * mult;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(i ? 0.035 : 0.1, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.6);
    });
  }

  soundBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    audioOn = !audioOn;
    soundBtn.classList.toggle("on", audioOn);
    soundBtn.setAttribute("aria-pressed", String(audioOn));
    soundLabel.textContent = audioOn ? "الصوت خدام" : "صوت";
    if (audioOn) {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      chime();
    }
  });

  /* ============ 7) شرارات على الكليك ============ */
  function sparkle(x, y, count) {
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "sparkle";
      const angle = (Math.PI * 2 * i) / count;
      const dist = rand(36, 104);
      s.style.left = x + "px";
      s.style.top = y + "px";
      s.style.setProperty("--x", Math.cos(angle) * dist + "px");
      s.style.setProperty("--y", Math.sin(angle) * dist + "px");
      s.style.setProperty("--c", pick(COLORS));
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("input,textarea")) return;
    sparkle(e.clientX, e.clientY, 12);
    chime();
  });

  /* ============ 8) تعمير المحتوى من SITE ============ */
  function render() {
    el("brandAr").textContent = SITE.brand.short;
    document.querySelector(".logo-en").textContent = SITE.brand.latin;
    el("heroScript").textContent = SITE.brand.heroScript;
    el("bigTitle").textContent = SITE.brand.short;
    el("tagline").textContent = SITE.brand.tagline;
    document.title = SITE.brand.name + " — " + SITE.offers.title + " · " + SITE.brand.area;
    el("heroWa").href = waLink("السلام عليكم، بغيت نحجز طاولة فـ " + SITE.brand.name + ".");

    if (SITE.demo.show) {
      el("demoBar").textContent = SITE.demo.bar;
    } else {
      el("demoBar").remove();
      document.documentElement.style.setProperty("--demo-h", "0px");
    }

    // العروض
    const O = SITE.offers;
    if (!O.show) {
      el("offers").remove();
    } else {
      el("offerBadge").textContent = O.badge;
      el("offerTitle").textContent = O.title;
      el("offerSub").textContent = O.sub;
      el("offerNote").textContent = O.note;
      el("offerGrid").innerHTML = O.items.map((o) => {
        return '<article class="offer reveal">' +
          '<div class="offer-top">' +
            '<h3>' + o.title + (o.tag ? '<span class="tag">' + o.tag + '</span>' : '') + '</h3>' +
            '<div class="price">' + o.price + '<small>' + o.unit + '</small></div>' +
          '</div>' +
          '<ul>' + o.includes.map((i) => "<li>" + i + "</li>").join("") + '</ul>' +
          '<a class="btn btn-primary" href="' + waLink(o.waText) + '" target="_blank" rel="noopener">' +
            ICON_WA + "احجز هاد العرض</a>" +
        '</article>';
      }).join("");
    }

    // الخدمات
    el("serviceGrid").innerHTML = SITE.services.map((s) => {
      return '<article class="service reveal">' +
        '<div class="ico" aria-hidden="true">' + (ICONS[s.icon] || "") + '</div>' +
        '<h3>' + s.title + '</h3><p>' + s.desc + '</p>' +
      '</article>';
    }).join("");

    // المنيو
    el("menuSub").textContent = SITE.menuSub;
    el("menuBody").innerHTML = SITE.menu.map((g) => {
      return '<div class="menu-group reveal">' +
        "<h3>" + g.group + "</h3>" +
        g.items.map((it) => {
          return '<div class="item"><div><div class="n">' + it.name + '</div>' +
            (it.desc ? '<div class="d">' + it.desc + "</div>" : "") +
            '</div><div class="p">' + it.price + '<small>د.م</small></div></div>';
        }).join("") +
      "</div>";
    }).join("");

    // الأوقات (اليوم الحالي مضوّي)
    const today = new Date().getDay();
    el("hoursList").innerHTML = SITE.hours.map((h) => {
      const on = h.days.indexOf(today) > -1 ? " today" : "";
      return '<div class="hrow' + on + '"><b>' + h.label + "</b><span>" + h.time + "</span></div>";
    }).join("");

    // الاتصال
    el("addrLine").textContent = SITE.contact.address;
    el("waBig").href = waLink();
    el("telLink").href = telHref;
    el("telLink").textContent = SITE.contact.phoneDisplay;
    el("mapLink").href = mapHref;
    el("footName").textContent = SITE.brand.name;
    el("footLine").textContent = SITE.contact.address + " · " + SITE.contact.phoneDisplay;
    el("footDemo").textContent = SITE.demo.foot;
  }

  /* ============ 9) الظهور بالسكرول ============ */
  function observeReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach((i) => i.classList.add("in"));
      return;
    }
    document.documentElement.classList.add("js-reveal");
    // شبكة أمان: إلا ما وصلش السكرول لشي بلاصة، المحتوى كيبان على أي حال
    setTimeout(() => items.forEach((i) => i.classList.add("in")), 1800);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en, i) => {
        if (en.isIntersecting) {
          const delay = Math.min(i * 70, 280);
          setTimeout(() => en.target.classList.add("in"), delay);
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    items.forEach((i) => io.observe(i));
  }

  /* ============ تشغيل ============ */
  render();
  applyYear();
  tick();
  setInterval(tick, 1000);
  buildAllStrings();
  observeReveals();
  setTimeout(buildAllStrings, 300); // بعد ما تحسب الخطوط العرض الحقيقي
})();
