(() => {
  "use strict";

  const CONFIG = window.ESCULTURALANA_CONFIG || {
    whatsappNumber: "584122681947",
    whatsappDisplay: "+58 412-2681947",
    accessoriesInstagramUrl: "https://www.instagram.com/esculturalana/?hl=es-la",
    galleryWorks: []
  };

  /* --------------------------------------------------------------------------
     1. Utilidades
     -------------------------------------------------------------------------- */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function formatDateEs(isoDate) {
    if (!isoDate) return "Por definir";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    const months = [
      "enero", "febrero", "marzo", "abril", "mayo", "junio",
      "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
    ];
    const year = parts[0];
    const monthIndex = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    if (monthIndex < 0 || monthIndex > 11 || Number.isNaN(day)) return isoDate;
    return `${day} de ${months[monthIndex]} de ${year}`;
  }

  function buildWhatsAppUrl(message) {
    const cleanPhone = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  /* --------------------------------------------------------------------------
     2. Header Scroll, Menú Móvil y Botón Flotante
     -------------------------------------------------------------------------- */
  const header = $("#site-header");
  const floatingWa = $("#floating-wa");
  const menuToggle = $("#menu-toggle");
  const mobileDrawer = $("#mobile-drawer");

  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (floatingWa) floatingWa.classList.toggle("is-visible", y > 480);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    mobileDrawer.classList.toggle("is-open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!expanded);
    });

    $$("a", mobileDrawer).forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  /* --------------------------------------------------------------------------
     3. Enlaces dinámicos desde Config y Fecha Mínima (hoy)
     -------------------------------------------------------------------------- */
  const yearEl = $("#current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const accLink = $("#accessories-ig-link");
  if (accLink && CONFIG.accessoriesInstagramUrl) {
    accLink.href = CONFIG.accessoriesInstagramUrl;
  }

  const footerWaLink = $("#footer-whatsapp-link");
  if (footerWaLink) {
    footerWaLink.textContent = `WhatsApp · ${CONFIG.whatsappDisplay}`;
  }

  const todayIso = new Date().toISOString().split("T")[0];
  ["#quick-date", "#booking-date"].forEach((sel) => {
    const input = $(sel);
    if (input) input.min = todayIso;
  });

  /* --------------------------------------------------------------------------
     4. Constructor Interactivo de Cita por WhatsApp
     -------------------------------------------------------------------------- */
  const bookingForm = $("#whatsapp-booking-form");
  const nameInput = $("#client-name");
  const serviceHidden = $("#booking-service");
  const dateInput = $("#booking-date");
  const locationSelect = $("#booking-location");
  const styleSelect = $("#booking-style");
  const accessoryCheck = $("#include-accessory");
  const trialCheck = $("#include-trial");
  const notesInput = $("#booking-notes");
  const previewEl = $("#whatsapp-preview");
  const errorName = $("#error-name");
  const copyBtn = $("#copy-message-btn");
  const copyLabel = $("#copy-message-label");
  const serviceChips = $$(".service-chips .chip");

  function setSelectedService(serviceValue) {
    if (!serviceHidden) return;
    serviceHidden.value = serviceValue;
    serviceChips.forEach((chip) => {
      const active = chip.dataset.value === serviceValue;
      chip.classList.toggle("is-selected", active);
      chip.setAttribute("aria-pressed", String(active));
    });
  }

  function composeBookingMessage() {
    const name = (nameInput?.value || "").trim();
    const service = serviceHidden?.value || "Alta Novia & Ceremonias";
    const rawDate = dateInput?.value || "";
    const dateText = formatDateEs(rawDate);
    const location = locationSelect?.value || "";
    const style = (styleSelect?.value || "").trim();
    const wantsAccessory = Boolean(accessoryCheck?.checked);
    const wantsTrial = Boolean(trialCheck?.checked);
    const notes = (notesInput?.value || "").trim();

    const lines = [
      `¡Hola Alana! Me gustaría agendar una cita en *${CONFIG.brandName}* ✨`,
      "",
      `• *Nombre:* ${name || "[Tu nombre]"}`,
      `• *Servicio:* ${service}`
    ];

    if (style) {
      lines.push(`• *Inspiración:* ${style}`);
    }
    if (rawDate || locationSelect) {
      lines.push(`• *Fecha tentativa:* ${dateText}`);
    }
    if (location) {
      lines.push(`• *Ubicación:* ${location}`);
    }
    if (wantsAccessory) {
      lines.push("• *Accesorio artesanal:* Sí, deseo asesoría para pieza a medida.");
    }
    if (wantsTrial) {
      lines.push("• *Prueba previa:* Sí, me gustaría coordinar prueba.");
    }
    if (notes) {
      lines.push(`• *Detalles:* ${notes}`);
    }

    lines.push("", "¿Tienes disponibilidad para esa fecha? Quedo atenta, gracias.");
    return lines.join("\n");
  }

  function updatePreview() {
    if (!previewEl) return;
    previewEl.textContent = composeBookingMessage();
  }

  serviceChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      setSelectedService(chip.dataset.value);
      updatePreview();
    });
  });

  [nameInput, dateInput, locationSelect, styleSelect, accessoryCheck, trialCheck, notesInput].forEach((el) => {
    if (!el) return;
    const evt = el.tagName === "SELECT" || el.type === "checkbox" || el.type === "date" ? "change" : "input";
    el.addEventListener(evt, () => {
      if (el === nameInput && errorName) errorName.textContent = "";
      updatePreview();
    });
  });

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = (nameInput?.value || "").trim();
      if (nameVal.length < 2) {
        if (errorName) errorName.textContent = "Por favor escribe tu nombre para personalizar tu solicitud.";
        nameInput?.focus();
        return;
      }
      if (errorName) errorName.textContent = "";
      const message = composeBookingMessage();
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    });
  }

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener("click", async () => {
      const text = composeBookingMessage();
      try {
        await navigator.clipboard.writeText(text);
        copyLabel.textContent = "¡Mensaje copiado al portapapeles!";
      } catch {
        copyLabel.textContent = "Selecciona y copia el mensaje arriba";
      }
      setTimeout(() => {
        copyLabel.textContent = "Copiar texto del mensaje";
      }, 2400);
    });
  }

  // Helper para saltar al constructor con datos preseleccionados
  function jumpToBooking({ service, date, style, includeAccessory } = {}) {
    if (service) setSelectedService(service);
    if (date && dateInput) dateInput.value = date;
    if (style && styleSelect) {
      if (styleSelect.tagName === "SELECT") {
        const exists = Array.from(styleSelect.options).some((opt) => opt.value === style);
        if (!exists) {
          const opt = new Option(style, style);
          styleSelect.add(opt);
        }
      }
      styleSelect.value = style;
    }
    if (typeof includeAccessory === "boolean" && accessoryCheck) {
      accessoryCheck.checked = includeAccessory;
    }
    updatePreview();

    const bookingSection = $("#agendar");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => nameInput?.focus({ preventScroll: true }), 550);
    }
  }

  /* --------------------------------------------------------------------------
     5. Barra Rápida del Hero & Botones de Servicios
     -------------------------------------------------------------------------- */
  const quickBar = $("#quick-booking-bar");
  const quickService = $("#quick-service");
  const quickDate = $("#quick-date");

  if (quickBar) {
    quickBar.addEventListener("submit", (e) => {
      e.preventDefault();
      jumpToBooking({
        service: quickService?.value,
        date: quickDate?.value
      });
    });
  }

  $$("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      jumpToBooking({
        service: btn.dataset.selectService,
        includeAccessory: btn.dataset.includeAccessory === "true"
      });
    });
  });

  /* --------------------------------------------------------------------------
     6. Galería Curada + Filtros + Lightbox
     -------------------------------------------------------------------------- */
  const galleryGrid = $("#gallery-grid");
  const filterBtns = $$(".filter-btn");
  const lightbox = $("#gallery-lightbox");
  const lbImg = $("#lightbox-img");
  const lbCat = $("#lightbox-category");
  const lbTitle = $("#lightbox-title");
  const lbDesc = $("#lightbox-desc");
  const lbBookBtn = $("#lightbox-book-btn");
  let activeWork = null;

  function renderGallery(filter = "all") {
    if (!galleryGrid) return;
    const isCompact = galleryGrid.dataset.compact === "true";
    const works = CONFIG.galleryWorks || [];
    let filtered =
      filter === "all"
        ? works
        : works.filter((w) => {
            if (Array.isArray(w.categories)) return w.categories.includes(filter);
            return w.category === filter;
          });

    // En la vista resumida "Todas", mostrar las 6 obras más representativas (cuadrícula limpia 2x3)
    if (isCompact && filter === "all") {
      filtered = filtered.slice(0, 6);
    }

    galleryGrid.innerHTML = "";

    filtered.forEach((work) => {
      const card = document.createElement("article");
      card.className = "work-card";
      card.innerHTML = `
        <div class="work-media" data-open-work="${work.id}" tabindex="0" role="button" aria-label="Ver detalles de ${work.title}">
          <span class="work-badge">${work.categoryLabel}</span>
          <picture>
            ${work.imageWebp ? `<source srcset="${work.imageWebp}" type="image/webp">` : ""}
            <img src="${work.image}" alt="${work.title} — ${work.caption}" loading="lazy" width="680" height="850">
          </picture>
          <div class="work-overlay">
            <h3 class="work-title">${work.title}</h3>
            <p class="work-caption">${work.caption}</p>
          </div>
        </div>
        ${
          isCompact
            ? ""
            : `<div class="work-footer">
          <button type="button" class="work-btn-text" data-open-work="${work.id}">Ver detalle</button>
          <button type="button" class="work-btn-inspire" data-inspire-work="${work.id}">Inspirarme &rarr;</button>
        </div>`
        }
      `;
      galleryGrid.appendChild(card);
    });
  }

  function openLightbox(workId) {
    const work = (CONFIG.galleryWorks || []).find((w) => w.id === workId);
    if (!work || !lightbox) return;
    activeWork = work;
    if (lbImg) {
      lbImg.src = work.image;
      lbImg.alt = `${work.title} — ${work.caption}`;
    }
    if (lbCat) lbCat.textContent = work.categoryLabel;
    if (lbTitle) lbTitle.textContent = work.title;
    if (lbDesc) lbDesc.textContent = work.description;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    activeWork = null;
  }

  if (galleryGrid) {
    galleryGrid.addEventListener("click", (e) => {
      const openTrigger = e.target.closest("[data-open-work]");
      if (openTrigger) {
        openLightbox(openTrigger.dataset.openWork);
        return;
      }
      const inspireTrigger = e.target.closest("[data-inspire-work]");
      if (inspireTrigger) {
        const work = (CONFIG.galleryWorks || []).find((w) => w.id === inspireTrigger.dataset.inspireWork);
        if (work) {
          jumpToBooking({
            service: work.servicePreset,
            style: work.stylePreset
          });
        }
      }
    });

    galleryGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const openTrigger = e.target.closest("[data-open-work]");
      if (openTrigger) {
        e.preventDefault();
        openLightbox(openTrigger.dataset.openWork);
      }
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("is-active", isCurrent);
        b.setAttribute("aria-selected", String(isCurrent));
      });
      renderGallery(btn.dataset.filter);
    });
  });

  if (lightbox) {
    $$("[data-close-lightbox]", lightbox).forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  if (lbBookBtn) {
    lbBookBtn.addEventListener("click", () => {
      if (!activeWork) return;
      const chosen = activeWork;
      closeLightbox();
      jumpToBooking({
        service: chosen.servicePreset,
        style: chosen.stylePreset
      });
    });
  }

  /* --------------------------------------------------------------------------
     7. Animaciones de Entrada (Scroll Reveal)
     -------------------------------------------------------------------------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-inview"));
  }

  // Inicialización
  renderGallery("all");
  updatePreview();
})();
