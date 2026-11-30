// ===== Year in footer =====
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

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
