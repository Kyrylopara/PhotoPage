// ===== Year in footer =====
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== Hero slideshow (3 columns, photos change in groups of three) =====
// Add or reorder photos here — just the file names from the /photos folder.
const heroPhotos = [
  "DSCF8871.jpg",
  "DSCF6482.jpg",
  "DSCF2218.jpg",
  "DSCF2226.jpg",
  "DSCF2353.jpg",
  "DSCF6445.jpg",
  "DSCF8883.jpg",
  "DSCF2007-редакт..jpg",
  "DSCF8920-редакт.-редакт.jpg",
  "DSCF9308_редакт_редакт_редакт_редакт_.jpg",
  "DSCF9309-редакт.-2-редакт.-редакт..jpg",
  "DSCF9311-редакт.-редакт.-редакт.-2.jpg",
];
const HERO_COLS = 3;
const heroEl = document.getElementById("hero-slideshow");
if (heroEl && heroPhotos.length) {
  // Split into groups of HERO_COLS photos (one group = one shown row).
  const groups = [];
  for (let i = 0; i < heroPhotos.length; i += HERO_COLS) {
    groups.push(heroPhotos.slice(i, i + HERO_COLS));
  }

  // Build one column per slot; each column stacks a slide for every group.
  const columns = [];
  for (let c = 0; c < HERO_COLS; c++) {
    const col = document.createElement("div");
    col.className = "hero-col";
    const slides = groups.map((group, g) => {
      const slide = document.createElement("div");
      slide.className = "hero-slide" + (g === 0 ? " is-active" : "");
      const src = group[c]; // may be undefined if the last group is short
      if (src) slide.style.backgroundImage = `url("${encodeURI("photos/" + src)}")`;
      col.appendChild(slide);
      return slide;
    });
    heroEl.appendChild(col);
    columns.push(slides);
  }

  if (groups.length > 1) {
    let current = 0;
    setInterval(() => {
      const next = (current + 1) % groups.length;
      columns.forEach((slides) => {
        slides[current].classList.remove("is-active");
        slides[next].classList.add("is-active");
      });
      current = next;
    }, 5000);
  }
}

// ===== Mobile nav toggle =====
const toggle = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("nav-links");
if (toggle && navLinks) {
  toggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

// ===== Placeholder gallery =====
// Replace this with your own <figure><img src="images/01.jpg" alt="..."></figure>
// blocks inside #gallery, or point `photos` at your real image URLs.
const gallery = document.getElementById("gallery");
if (gallery) {
  // Each tile is a gradient placeholder of varying height for a masonry look.
  const tiles = [
    { h: 360, c1: "#d8d2c7", c2: "#a89c8a" },
    { h: 280, c1: "#cdc6ba", c2: "#9b8f7d" },
    { h: 420, c1: "#e0dad0", c2: "#b3a692" },
    { h: 320, c1: "#d2cabd", c2: "#9d917f" },
    { h: 300, c1: "#dcd6cb", c2: "#aa9e8c" },
    { h: 400, c1: "#d4cdbf", c2: "#a2967f" },
    { h: 340, c1: "#cfc8bb", c2: "#978b78" },
    { h: 380, c1: "#ddd7cd", c2: "#b0a48f" },
    { h: 290, c1: "#d6cfc2", c2: "#9f9381" },
  ];

  tiles.forEach((t, i) => {
    const fig = document.createElement("figure");
    const div = document.createElement("div");
    div.className = "ph";
    div.style.setProperty("--h", t.h + "px");
    div.style.setProperty("--c1", t.c1);
    div.style.setProperty("--c2", t.c2);
    div.dataset.label = "Photo " + (i + 1);
    fig.appendChild(div);
    gallery.appendChild(fig);
  });
}

// ===== Lightbox (works for real <img> photos) =====
const lightbox = document.getElementById("lightbox");
if (lightbox) {
  const lbImg = lightbox.querySelector(".lightbox-img");
  const closeBtn = lightbox.querySelector(".lightbox-close");

  document.querySelectorAll("#gallery figure img").forEach((img) => {
    img.closest("figure").addEventListener("click", () => {
      lbImg.src = img.src;
      lbImg.alt = img.alt || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  const close = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lbImg.src = "";
  };
  closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

// ===== Contact form (front-end only stub) =====
const form = document.getElementById("contact-form");
if (form) {
  const status = document.getElementById("form-status");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = "Please fill in all fields.";
      return;
    }
    // No backend yet — wire this to email/Formspree/Netlify Forms later.
    status.textContent = "Thanks! Your message is ready to send (connect a backend to deliver it).";
    form.reset();
  });
}

// ===== Booking calendar =====
// EDIT HERE: дати у форматі "РРРР-ММ-ДД", у кожній — список слотів.
// free: true  → вільний слот (клікабельний, веде в Telegram)
// free: false → зайнятий слот (показується перекресленим)
const schedule = {
  "2026-06-30": [{ t: "16:00", free: true }],
  "2026-07-01": [{ t: "10:00", free: true }, { t: "13:00", free: true }, { t: "16:00", free: false }],
  "2026-07-02": [{ t: "11:00", free: false }, { t: "15:00", free: false }],
  "2026-07-04": [{ t: "10:00", free: true }, { t: "14:00", free: true }],
  "2026-07-05": [{ t: "12:00", free: true }],
  "2026-07-08": [{ t: "10:00", free: true }, { t: "13:00", free: true }, { t: "16:00", free: true }],
  "2026-07-09": [{ t: "11:00", free: false }],
  "2026-07-11": [{ t: "10:00", free: true }, { t: "14:00", free: true }],
  "2026-07-12": [{ t: "15:00", free: true }],
  "2026-07-15": [{ t: "10:00", free: true }, { t: "13:00", free: true }],
  "2026-07-18": [{ t: "11:00", free: true }, { t: "16:00", free: false }],
  "2026-07-19": [{ t: "12:00", free: true }],
};
const TELEGRAM_URL = "https://t.me/Ann_Polevaya";

const calEl = document.getElementById("calendar");
if (calEl) {
  const titleEl = document.getElementById("cal-title");
  const weekdaysEl = document.getElementById("cal-weekdays");
  const gridEl = document.getElementById("cal-grid");
  const prevBtn = document.getElementById("cal-prev");
  const nextBtn = document.getElementById("cal-next");
  const slotsBox = document.getElementById("cal-slots");
  const slotsTitle = document.getElementById("cal-slots-title");
  const slotsList = document.getElementById("cal-slots-list");

  const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];
  const MONTHS = [
    "Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень",
    "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень",
  ];

  // Weekday header (Mon-first)
  WEEKDAYS.forEach((d) => {
    const s = document.createElement("span");
    s.textContent = d;
    weekdaysEl.appendChild(s);
  });

  const pad = (n) => String(n).padStart(2, "0");
  const keyOf = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;

  const now = new Date();
  const todayKey = keyOf(now.getFullYear(), now.getMonth(), now.getDate());
  let viewYear = now.getFullYear();
  let viewMonth = now.getMonth();
  let selectedKey = null;

  function hasFree(slots) {
    return slots && slots.some((s) => s.free);
  }

  function renderSlots(key) {
    const slots = schedule[key] || [];
    const [y, m, d] = key.split("-").map(Number);
    slotsTitle.textContent = `${d} ${MONTHS[m - 1]} ${y}`;
    slotsList.innerHTML = "";
    slots.forEach((s) => {
      if (s.free) {
        const a = document.createElement("a");
        a.className = "slot slot-free";
        a.href = TELEGRAM_URL;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = s.t;
        slotsList.appendChild(a);
      } else {
        const span = document.createElement("span");
        span.className = "slot slot-busy";
        span.textContent = s.t;
        slotsList.appendChild(span);
      }
    });
    if (!slots.length) {
      const span = document.createElement("span");
      span.className = "slot slot-busy";
      span.textContent = "Немає слотів";
      slotsList.appendChild(span);
    }
    slotsBox.hidden = false;
  }

  function render() {
    titleEl.textContent = `${MONTHS[viewMonth]} ${viewYear}`;
    gridEl.innerHTML = "";

    // Leading blanks — JS getDay() is Sun=0, we want Mon=0
    const first = new Date(viewYear, viewMonth, 1).getDay();
    const lead = (first + 6) % 7;
    for (let i = 0; i < lead; i++) {
      const blank = document.createElement("div");
      blank.className = "cal-day is-empty";
      gridEl.appendChild(blank);
    }

    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) {
      const key = keyOf(viewYear, viewMonth, d);
      const cell = document.createElement("div");
      cell.className = "cal-day";
      cell.textContent = d;

      const slots = schedule[key];
      const isPast = key < todayKey;

      if (isPast) {
        cell.classList.add("is-past");
      } else if (hasFree(slots)) {
        cell.classList.add("has-free");
        const dot = document.createElement("i");
        dot.className = "dot dot-free";
        cell.appendChild(dot);
        cell.addEventListener("click", () => {
          selectedKey = key;
          render();
          renderSlots(key);
        });
      } else if (slots && slots.length) {
        cell.classList.add("is-busy");
        const dot = document.createElement("i");
        dot.className = "dot dot-busy";
        cell.appendChild(dot);
      }

      if (key === selectedKey) cell.classList.add("is-selected");
      gridEl.appendChild(cell);
    }
  }

  prevBtn.addEventListener("click", () => {
    if (viewMonth === 0) { viewMonth = 11; viewYear--; } else { viewMonth--; }
    render();
  });
  nextBtn.addEventListener("click", () => {
    if (viewMonth === 11) { viewMonth = 0; viewYear++; } else { viewMonth++; }
    render();
  });

  render();
}

// ===== Studio filters (by city + district) =====
const studioGrid = document.getElementById("studio-grid");
if (studioGrid) {
  const citySel = document.getElementById("filter-city");
  const regionSel = document.getElementById("filter-region");
  const emptyMsg = document.getElementById("studio-empty");
  const items = Array.from(studioGrid.querySelectorAll(".studio-item"));

  // Read "Місто · Район" from each card.
  const data = items.map((el) => {
    const parts = el.querySelector(".studio-area").textContent.split("·");
    return {
      el,
      city: (parts[0] || "").trim(),
      region: (parts[1] || "").trim(),
    };
  });

  const uniq = (arr) => [...new Set(arr)].filter(Boolean).sort((a, b) => a.localeCompare(b, "uk"));

  function fill(select, values) {
    const keep = select.firstElementChild; // "Усі ..." option
    select.innerHTML = "";
    select.appendChild(keep);
    values.forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v;
      opt.textContent = v;
      select.appendChild(opt);
    });
  }

  fill(citySel, uniq(data.map((d) => d.city)));

  function refreshRegions() {
    const city = citySel.value;
    const regions = uniq(
      data.filter((d) => !city || d.city === city).map((d) => d.region)
    );
    const prev = regionSel.value;
    fill(regionSel, regions);
    // keep the chosen region if it's still valid
    if (regions.includes(prev)) regionSel.value = prev;
  }

  function apply() {
    const city = citySel.value;
    const region = regionSel.value;
    let shown = 0;
    data.forEach((d) => {
      const ok = (!city || d.city === city) && (!region || d.region === region);
      d.el.hidden = !ok;
      if (ok) shown++;
    });
    emptyMsg.hidden = shown !== 0;
  }

  refreshRegions();

  citySel.addEventListener("change", () => {
    refreshRegions();
    apply();
  });
  regionSel.addEventListener("change", apply);
}
