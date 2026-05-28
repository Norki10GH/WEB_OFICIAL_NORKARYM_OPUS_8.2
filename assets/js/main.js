/* =========================================================================
   NORKÄRŸM · Interaccions de la landing
   ========================================================================= */
(function () {
  "use strict";

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* --------------------------------------------------------------------- */
  /* Any al footer                                                          */
  /* --------------------------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* --------------------------------------------------------------------- */
  /* Navbar: estat "scrolled"                                               */
  /* --------------------------------------------------------------------- */
  const nav = document.getElementById("nav");
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* --------------------------------------------------------------------- */
  /* Menú mòbil                                                             */
  /* --------------------------------------------------------------------- */
  const toggle = document.getElementById("navToggle");
  const mobile = document.getElementById("navMobile");

  const closeMenu = () => {
    if (!toggle || !mobile) return;
    toggle.classList.remove("open");
    mobile.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Obre el menú");
  };

  if (toggle && mobile) {
    toggle.addEventListener("click", () => {
      const isOpen = mobile.classList.toggle("open");
      toggle.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Tanca el menú" : "Obre el menú");
    });
    mobile.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", closeMenu)
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* --------------------------------------------------------------------- */
  /* Reveal on scroll                                                       */
  /* --------------------------------------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* --------------------------------------------------------------------- */
  /* Terminal: animació d'escriptura                                        */
  /* --------------------------------------------------------------------- */
  const term = document.getElementById("term");
  const lines = [
    { html: '<span class="prompt">norkarym@factoria</span>:<span class="accent">~</span>$ build --ecosistema', pause: 360 },
    { html: '<span class="ok">✓</span> KÄRŸ <span class="muted">········</span> plataforma SaaS modular' },
    { html: '<span class="ok">✓</span> Bolet OS <span class="muted">·····</span> SIG predictiu micològic' },
    { html: '<span class="ok">✓</span> VergerOS <span class="muted">·····</span> IoT · hort regeneratiu 4.0' },
    { html: '<span class="ok">✓</span> Apps a mida <span class="muted">··</span> productes per a clients' },
    { html: '<span class="arrow">→</span> Gaming <span class="muted">·······</span> experiències digitals' },
    { html: '&nbsp;', pause: 120 },
    { html: '<span class="accent">✔ producció estable · main protegida · CI/CD en verd</span>', pause: 0 },
  ];

  function renderAll() {
    if (!term) return;
    term.innerHTML = lines
      .map((l) => '<div class="line">' + l.html + "</div>")
      .join("");
  }

  function typeLines() {
    if (!term) return;
    let i = 0;
    const next = () => {
      if (i >= lines.length) {
        const c = document.createElement("span");
        c.className = "cursor";
        term.appendChild(c);
        return;
      }
      const div = document.createElement("div");
      div.className = "line";
      div.innerHTML = lines[i].html;
      div.style.opacity = "0";
      div.style.transform = "translateY(6px)";
      div.style.transition = "opacity .3s ease, transform .3s ease";
      term.appendChild(div);
      requestAnimationFrame(() => {
        div.style.opacity = "1";
        div.style.transform = "none";
      });
      const delay = lines[i].pause != null ? lines[i].pause : 240;
      i++;
      setTimeout(next, delay + 180);
    };
    next();
  }

  if (term) {
    if (prefersReduced) {
      renderAll();
    } else {
      // Comença a escriure quan el hero és visible
      if ("IntersectionObserver" in window) {
        const tObs = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                typeLines();
                obs.disconnect();
              }
            });
          },
          { threshold: 0.4 }
        );
        tObs.observe(term);
      } else {
        typeLines();
      }
    }
  }

  /* --------------------------------------------------------------------- */
  /* Formulari de contacte → mailto                                         */
  /* --------------------------------------------------------------------- */
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get("name") || "").toString().trim();
      const email = (data.get("email") || "").toString().trim();
      const message = (data.get("message") || "").toString().trim();

      if (!name || !email || !message) {
        form.reportValidity();
        return;
      }

      const subject = encodeURIComponent("Contacte web · " + name);
      const body = encodeURIComponent(
        "Nom: " + name + "\nCorreu: " + email + "\n\n" + message
      );
      window.location.href =
        "mailto:norki10@norkarym.com?subject=" + subject + "&body=" + body;
    });
  }

  /* --------------------------------------------------------------------- */
  /* Nav: marca enllaç actiu segons secció                                  */
  /* --------------------------------------------------------------------- */
  const sectionIds = ["ecosistema", "metode", "empresa", "contacte"];
  const navLinks = Array.from(
    document.querySelectorAll('.nav-links a[href^="#"]')
  );
  if (navLinks.length && "IntersectionObserver" in window) {
    const map = new Map();
    navLinks.forEach((a) => map.set(a.getAttribute("href").slice(1), a));
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = map.get(entry.target.id);
          if (link && entry.isIntersecting) {
            navLinks.forEach((a) => (a.style.color = ""));
            link.style.color = "var(--text)";
          }
        });
      },
      { threshold: 0.5 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }
})();
