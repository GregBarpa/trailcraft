/* ============================================================
   TrailCraft — comportamiento de la web
   Rellena el bloque CONFIG con los enlaces reales antes de publicar.
   ============================================================ */

const CONFIG = {
  // Enlaces de destino. Si quedan vacíos, la web avisa en vez de llevar a ninguna parte.
  youtube: "https://www.youtube.com/channel/UCzeJBs_4p1vua53Zs1u6smQ",
  youtubeList: "https://www.youtube.com/playlist?list=PLUmHLEphvAJY",
  github: "https://github.com/GregBarpa/trailcraft",
  download: "https://github.com/GregBarpa/trailcraft/releases/latest",
  feedback: "https://github.com/GregBarpa/trailcraft/issues",
  license: "https://github.com/GregBarpa/trailcraft/blob/main/LICENSE",
  privacy: "https://github.com/GregBarpa/trailcraft/blob/main/PRIVACY.md",
  notices: "https://github.com/GregBarpa/trailcraft/blob/main/THIRD_PARTY_NOTICES.md",
  // Datos de la entrega: se actualizan al publicar (ver RELEASING.md).
  version: "1.0.4",
  size: "337,8 MB",
  sha256: "A7C69B8A0002FF416C5661C45D2610E01F79B2A88CBCDA887853EEC68AC795A7"
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ── Enlaces pendientes ───────────────────────────────────── */

let toastTimer = 0;
function toast(message) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3400);
}

function applyLinks() {
  $$("[data-link]").forEach((el) => {
    const key = el.dataset.link;
    const url = CONFIG[key];
    if (url) {
      el.setAttribute("href", url);
      const external = /^https?:/i.test(url);
      if (external) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
      }
      return;
    }
    el.addEventListener("click", (ev) => {
      ev.preventDefault();
      toast(key === "youtubeList"
        ? "La lista de TrailCraft se enlazará al publicar. Mientras tanto, el manual ya está disponible."
        : "Enlace pendiente de publicar. Mientras tanto, el manual ya está disponible.");
    });
  });

  const version = $("#dl-version");
  if (version && CONFIG.version) version.textContent = CONFIG.version;
  const size = $("#dl-size");
  if (size && CONFIG.size) size.textContent = CONFIG.size;
  const sha = $("#dl-sha");
  if (sha && CONFIG.sha256) sha.textContent = CONFIG.sha256;
}

/* ── Cabecera, progreso y menú ────────────────────────────── */

function setupHeader() {
  const header = $(".site-header");
  const bar = $("#scroll-progress");
  const onScroll = () => {
    const y = window.scrollY || 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle("is-scrolled", y > 12);
    if (bar) bar.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const nav = $("#main-nav");
  const btn = $("#menu-btn");
  if (nav && btn) {
    const close = () => {
      nav.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Abrir menú");
    };
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
    nav.addEventListener("click", (ev) => {
      if (ev.target.closest("a")) close();
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") close();
    });
  }
}

function setupCurrentSection() {
  const links = $$(".main-nav a");
  const map = new Map();
  links.forEach((link) => {
    const id = link.getAttribute("href");
    const section = id && id.startsWith("#") ? $(id) : null;
    if (section) map.set(section, link);
  });
  if (!map.size || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.remove("is-current"));
        const link = map.get(entry.target);
        if (link) link.classList.add("is-current");
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  map.forEach((_, section) => observer.observe(section));
}

/* ── Entradas suaves ──────────────────────────────────────── */

function setupReveal() {
  const nodes = $$(
    ".section-head, .pillar, .pull-quote, .step, .feature, .studio, .help-card, .req, .download-panel, .feedback-card, .feedback-copy, .faq details"
  );
  if (!nodes.length) return;
  nodes.forEach((el, index) => {
    el.dataset.reveal = "";
    el.style.transitionDelay = `${(index % 6) * 45}ms`;
  });
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );
  nodes.forEach((el) => observer.observe(el));
  // Red de seguridad: si algo no llega a observarse, se muestra igualmente.
  setTimeout(() => nodes.forEach((el) => el.classList.add("is-in")), 2600);
}

/* ── Funciones: filtro y plegado ──────────────────────────── */

function setupFeatures() {
  const grid = $("#feature-grid");
  const btn = $("#features-toggle");
  if (!grid || !btn) return;

  const cards = $$(".feature", grid);
  const label = $(".when-collapsed", btn);
  if (label) label.textContent = `Ver las ${cards.length} funciones`;

  const setExpanded = (expanded) => {
    grid.classList.toggle("is-collapsed", !expanded);
    btn.setAttribute("aria-expanded", String(expanded));
  };

  setExpanded(false);
  btn.addEventListener("click", () => setExpanded(btn.getAttribute("aria-expanded") !== "true"));

  // Al filtrar, se despliegan las coincidencias para que no queden escondidas.
  $$(".filters .chip").forEach((chip) => {
    chip.addEventListener("click", () => setExpanded(true));
  });
}

function setupFilters() {
  const chips = $$(".filters .chip");
  const cards = $$("#feature-grid .feature");
  const empty = $("#filter-empty");
  if (!chips.length || !cards.length) return;

  chips.forEach((chip) => {
    const cat = chip.dataset.filter;
    const total = cat === "all" ? cards.length : cards.filter((c) => c.dataset.cat === cat).length;
    const count = chip.querySelector(".count");
    if (count) count.textContent = String(total);
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const cat = chip.dataset.filter;
      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", String(active));
      });
      let visible = 0;
      cards.forEach((card) => {
        const show = cat === "all" || card.dataset.cat === cat;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (empty) empty.hidden = visible !== 0;
    });
  });
}

/* ── Copiar el hash ───────────────────────────────────────── */

async function setupCopy() {
  const btn = $("#copy-sha");
  const target = $("#dl-sha");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const value = (CONFIG.sha256 || target?.textContent || "").trim();
    if (!CONFIG.sha256) {
      toast("El SHA-256 se publica junto con la descarga.");
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      btn.textContent = "Copiado";
      setTimeout(() => { btn.textContent = "Copiar"; }, 1800);
    } catch {
      toast("No se pudo copiar. Selecciona el texto y cópialo a mano.");
    }
  });
}

/* ── Arranque ─────────────────────────────────────────────── */

document.documentElement.classList.add("js");
applyLinks();
setupHeader();
setupCurrentSection();
setupFeatures();
setupFilters();
setupCopy();
setupReveal();
