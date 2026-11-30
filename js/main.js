(function () {
  const WHATSAPP_NUMBER = "573114743343";
  const WHATSAPP_DEFAULT_MESSAGE = "Hola SIDELEC, tengo dudas y deseo hablar con ustedes.";
  const WHATSAPP_QUOTE_MESSAGE = "Hola SIDELEC, quiero solicitar una cotización del Kit Panel Solar 12vdc.";
  const POPUP_DELAY_MS = 4000;

  const navToggle = document.querySelector(".js-nav-toggle");
  const navMenu = document.querySelector(".js-nav-menu");
  const dropdownTrigger = document.querySelector(".js-dropdown-trigger");
  const dropdownMenu = document.querySelector(".js-dropdown-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navMenu.classList.toggle("is-open", !expanded);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
        if (dropdownTrigger && dropdownMenu) {
          dropdownTrigger.setAttribute("aria-expanded", "false");
          dropdownMenu.classList.remove("is-open");
        }
      });
    });
  }

  if (dropdownTrigger && dropdownMenu) {
    dropdownTrigger.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const isOpen = dropdownTrigger.getAttribute("aria-expanded") === "true";
      dropdownTrigger.setAttribute("aria-expanded", String(!isOpen));
      dropdownMenu.classList.toggle("is-open", !isOpen);
    });

    document.addEventListener("click", (event) => {
      if (!dropdownMenu.contains(event.target) && !dropdownTrigger.contains(event.target)) {
        dropdownTrigger.setAttribute("aria-expanded", "false");
        dropdownMenu.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        dropdownTrigger.setAttribute("aria-expanded", "false");
        dropdownMenu.classList.remove("is-open");
      }
    });
  }

  const autoRevealTargets = document.querySelectorAll(
    [
      "main > section .o-container > div:first-child",
      ".c-hero__content",
      ".c-hero__media",
      ".c-card:not(.c-gallery__slide)",
      ".c-gallery__header",
      ".c-gallery__track",
      ".c-footer"
    ].join(", ")
  );

  autoRevealTargets.forEach((el, index) => {
    if (!el.closest(".c-gallery__belt") && !el.classList.contains("u-reveal")) {
      el.classList.add("u-reveal");
      const delayStep = index % 4;
      if (delayStep > 0) {
        el.classList.add(`u-reveal--delay-${delayStep}`);
      }
    }
  });

  const revealElements = Array.from(document.querySelectorAll(".u-reveal"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealElements.length > 0) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealIfInView = (el) => {
        const rect = el.getBoundingClientRect();
        const viewHeight = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top < viewHeight * 0.92 && rect.bottom > 0) {
          el.classList.add("is-visible");
          return true;
        }
        return false;
      };

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -24px 0px"
        }
      );

      revealElements.forEach((el) => {
        if (!revealIfInView(el)) {
          observer.observe(el);
        }
      });
    }
  }

  if (!document.querySelector(".js-promo-popup")) {
    const quoteUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_QUOTE_MESSAGE)}`;
    const popup = document.createElement("aside");
    popup.className = "c-promo-popup js-promo-popup";
    popup.setAttribute("aria-label", "Cotizar Kit Panel Solar 12vdc");
    popup.innerHTML = `
      <button type="button" class="c-promo-popup__close js-promo-close" aria-label="Cerrar ventana emergente">&times;</button>
      <a href="${quoteUrl}" target="_blank" rel="noopener noreferrer" class="c-promo-popup__link">
        <div class="c-promo-popup__media">
          <img src="images/kit-panel-solar-12vdc.png" alt="Kit Panel Solar 12vdc SIDELEC">
        </div>
        <div class="c-promo-popup__body">
          <span class="c-promo-popup__badge">SOLAR 12 VDC</span>
          <strong class="c-promo-popup__title">Kit Panel Solar 12vdc</strong>
          <span class="c-promo-popup__cta">Cotizar ahora &rarr;</span>
        </div>
      </a>
    `;
    document.body.appendChild(popup);

    const closeBtn = popup.querySelector(".js-promo-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        popup.classList.remove("is-visible");
        popup.classList.add("is-dismissed");
      });
    }

    window.setTimeout(() => {
      if (!popup.classList.contains("is-dismissed")) {
        popup.classList.add("is-visible");
      }
    }, POPUP_DELAY_MS);
  }

  if (!document.querySelector(".js-wa-float")) {
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`;
    const floatContainer = document.createElement("div");
    floatContainer.className = "c-wa-float js-wa-float";
    floatContainer.innerHTML = `
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="c-wa-float__link" aria-label="¿Tienes dudas? Habla con nosotros por WhatsApp">
        <span class="c-wa-float__bubble">¿Tienes dudas? <strong>Habla con nosotros</strong></span>
        <span class="c-wa-float__btn" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 3C8.82 3 3 8.82 3 16C3 18.45 3.68 20.74 4.86 22.7L3.5 28.5L9.47 27.16C11.36 28.19 13.61 28.75 16 28.75C23.18 28.75 29 22.93 29 15.75C29 8.82 23.18 3 16 3Z" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>
            <path d="M11.6 10.7C11.35 10.15 11.08 10.14 10.84 10.13C10.64 10.12 10.41 10.12 10.18 10.12C9.95 10.12 9.57 10.21 9.25 10.56C8.93 10.91 8.03 11.77 8.03 13.52C8.03 15.27 9.3 16.96 9.48 17.2C9.66 17.44 11.94 21.02 15.52 22.42C18.49 23.58 19.1 23.35 19.76 23.29C20.42 23.23 21.88 22.42 22.18 21.58C22.48 20.74 22.48 20.02 22.39 19.87C22.3 19.72 22.06 19.63 21.71 19.45C21.36 19.27 19.63 18.42 19.31 18.3C18.99 18.18 18.75 18.12 18.51 18.47C18.27 18.82 17.59 19.63 17.38 19.87C17.17 20.11 16.96 20.14 16.61 19.96C16.26 19.78 15.13 19.41 13.79 18.21C12.75 17.28 12.05 16.13 11.84 15.78C11.63 15.43 11.82 15.24 12 15.06C12.16 14.9 12.36 14.64 12.54 14.43C12.72 14.22 12.78 14.07 12.9 13.83C13.02 13.59 12.96 13.38 12.87 13.2C12.78 13.02 12.08 11.29 11.6 10.7Z" fill="currentColor"/>
          </svg>
        </span>
      </a>
    `;
    document.body.appendChild(floatContainer);
  }

  const contactForm = document.querySelector(".js-contact-form");
  const feedback = document.querySelector(".js-form-feedback");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name")?.value.trim() || "";
      const product = document.getElementById("product")?.value.trim() || "";
      const email = document.getElementById("email")?.value.trim() || "";
      const message = document.getElementById("message")?.value.trim() || "";

      const lines = [
        "Hola SIDELEC, deseo solicitar una cotización:",
        name ? `• Nombre: ${name}` : "",
        product ? `• Equipo/Línea: ${product}` : "",
        email ? `• Correo (canal secundario): ${email}` : "",
        message ? `• Detalles: ${message}` : ""
      ].filter(Boolean);

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

      if (feedback) {
        feedback.textContent = "Redirigiendo a WhatsApp con tu solicitud lista...";
        feedback.classList.remove("u-hidden");
      }

      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
})();