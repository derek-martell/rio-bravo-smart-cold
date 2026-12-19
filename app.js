(() => {
  const WA_NUMBER = "51939256872";

  // Competitive pack pricing (S/)
  const PACK_DATA = {
    1: { name: "Split Individual (1 equipo)", total: 139, unit: 139, savingsText: "Precio todo incluido (unidad interna y externa)." },
    2: { name: "Pack Dúo (2 equipos)", total: 239, unit: 119.5, savingsText: "Ahorras <strong>S/ 39</strong> frente a contratar 2 servicios por separado." },
    3: { name: "Pack Hogar / Oficina (3 equipos)", total: 329, unit: 109.67, savingsText: "Ahorras <strong>S/ 88</strong> frente a contratar 3 servicios por separado." },
    4: { name: "Pack 4 equipos", total: 420, unit: 105, savingsText: "Ahorras <strong>S/ 136</strong> frente a contratar 4 servicios por separado." },
    5: { name: "Pack Corporativo (5+ equipos)", total: 500, unit: 100, savingsText: "Tarifa especial desde <strong>S/ 100 c/u</strong>. Escríbenos para cotizar el total exacto." }
  };

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.setAttribute("aria-hidden", "true");
      });
    });
  }

  // Interactive Pack Calculator & Appointment Slots (Lima timezone UTC-5)
  const qtyButtons = document.querySelectorAll(".qty-btn");
  const districtSelect = document.getElementById("calc-district");
  const dateInput = document.getElementById("calc-date");
  const slotsContainer = document.getElementById("calc-slots");
  const slotHintEl = document.getElementById("calc-slot-hint");
  const scheduleTextEl = document.getElementById("calc-schedule-text");
  const packNameEl = document.getElementById("calc-pack-name");
  const totalEl = document.getElementById("calc-total");
  const unitEl = document.getElementById("calc-unit-detail");
  const savingsEl = document.getElementById("calc-savings");
  const calcWaBtn = document.getElementById("calc-wa-btn");

  const WEEKDAY_SLOTS = [
    { startHour: 8, label: "8:00 – 10:00 a. m." },
    { startHour: 10, label: "10:00 – 12:00 p. m." },
    { startHour: 13, label: "1:00 – 3:00 p. m." },
    { startHour: 15, label: "3:00 – 5:00 p. m." },
    { startHour: 17, label: "5:00 – 7:00 p. m." }
  ];

  const SATURDAY_SLOTS = [
    { startHour: 8, label: "8:00 – 10:00 a. m." },
    { startHour: 10, label: "10:00 – 12:00 p. m." },
    { startHour: 13, label: "1:00 – 3:00 p. m." }
  ];

  let selectedQty = 2;
  let selectedSlot = "";

  function getLimaNow() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utcMs - 5 * 3600000);
  }

  function toISODate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function parseISODate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function formatDisplayDate(iso) {
    if (!iso) return "";
    const dt = parseISODate(iso);
    const days = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
    const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
    return `${days[dt.getDay()]} ${dt.getDate()} ${months[dt.getMonth()]}`;
  }

  function getAvailableSlots(isoDate) {
    if (!isoDate) return [];
    const limaNow = getLimaNow();
    const todayIso = toISODate(limaNow);
    const target = parseISODate(isoDate);
    const day = target.getDay();

    if (day === 0) return []; // Domingo: previa coordinación
    const base = day === 6 ? SATURDAY_SLOTS : WEEKDAY_SLOTS;

    if (isoDate === todayIso) {
      const currentHour = limaNow.getHours();
      return base.filter((slot) => slot.startHour > currentHour);
    }
    if (isoDate < todayIso) return [];
    return base;
  }

  function initDatePicker() {
    if (!dateInput) return;
    const limaNow = getLimaNow();
    const todayIso = toISODate(limaNow);
    dateInput.min = todayIso;

    // Pick today if slots remain, else next working day (skip Sunday)
    let defaultDate = new Date(limaNow.getFullYear(), limaNow.getMonth(), limaNow.getDate());
    if (getAvailableSlots(toISODate(defaultDate)).length === 0) {
      defaultDate.setDate(defaultDate.getDate() + 1);
      if (defaultDate.getDay() === 0) {
        defaultDate.setDate(defaultDate.getDate() + 1);
      }
    }
    dateInput.value = toISODate(defaultDate);
  }

  function renderSlots() {
    if (!slotsContainer || !dateInput) return;
    const isoDate = dateInput.value;
    const available = getAvailableSlots(isoDate);
    slotsContainer.innerHTML = "";

    if (available.length === 0) {
      selectedSlot = "Por coordinar";
      const day = isoDate ? parseISODate(isoDate).getDay() : -1;
      const msg =
        day === 0
          ? "Los domingos atendemos previa coordinación. Elige otro día o escríbenos por WhatsApp."
          : "Ya no quedan bloques disponibles para esta fecha. Elige el siguiente día.";
      const emptyEl = document.createElement("div");
      emptyEl.className = "slot-empty";
      emptyEl.textContent = msg;
      slotsContainer.appendChild(emptyEl);
      if (slotHintEl) slotHintEl.textContent = "También puedes enviarnos tu solicitud para coordinar.";
      return;
    }

    if (slotHintEl) {
      slotHintEl.textContent = `Mostrando ${available.length} horario${available.length > 1 ? "s" : ""} disponible${available.length > 1 ? "s" : ""} para el ${formatDisplayDate(isoDate)}.`;
    }

    if (!available.some((s) => s.label === selectedSlot)) {
      selectedSlot = available[0].label;
    }

    available.forEach((slot) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `slot-btn${slot.label === selectedSlot ? " is-active" : ""}`;
      btn.textContent = slot.label;
      btn.addEventListener("click", () => {
        selectedSlot = slot.label;
        slotsContainer.querySelectorAll(".slot-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        updateCalculator();
      });
      slotsContainer.appendChild(btn);
    });
  }

  function formatUnit(amount) {
    return Number.isInteger(amount) ? `S/ ${amount}` : `S/ ${amount.toFixed(2)}`;
  }

  function updateCalculator() {
    const data = PACK_DATA[selectedQty];
    const district = districtSelect ? districtSelect.value : "Lima";
    const dateVal = dateInput ? dateInput.value : "";
    const dateText = formatDisplayDate(dateVal);
    const isPlus = selectedQty === 5;

    if (packNameEl) packNameEl.textContent = data.name;
    if (totalEl) totalEl.textContent = isPlus ? `Desde S/ ${data.total}` : `S/ ${data.total}`;
    if (unitEl) {
      unitEl.textContent = `${formatUnit(data.unit)} por equipo · Todo incluido`;
    }
    if (savingsEl) savingsEl.innerHTML = data.savingsText;
    if (scheduleTextEl) {
      scheduleTextEl.textContent = dateText ? `${dateText} · ${selectedSlot}` : selectedSlot;
    }

    if (calcWaBtn) {
      const priceLabel = isPlus ? `desde S/ ${data.total}` : `S/ ${data.total}`;
      const schedulePart = dateText ? ` para el ${dateText} (${selectedSlot})` : "";
      const message = `Hola RÍO BRAVO SMART COLD, quiero confirmar una cita para el ${data.name} en ${district}${schedulePart} (${priceLabel}).`;
      calcWaBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    }
  }

  qtyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      qtyButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      selectedQty = Number(btn.dataset.qty);
      updateCalculator();
    });
  });

  if (districtSelect) {
    districtSelect.addEventListener("change", updateCalculator);
  }

  if (dateInput) {
    dateInput.addEventListener("change", () => {
      renderSlots();
      updateCalculator();
    });
  }

  initDatePicker();
  renderSlots();
  updateCalculator();

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");

  function setFaqHeight(item, open) {
    const answer = item.querySelector(".faq-answer");
    const button = item.querySelector(".faq-question");
    if (!answer || !button) return;

    item.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    answer.style.maxHeight = open ? `${answer.scrollHeight}px` : "0px";
  }

  faqItems.forEach((item) => {
    if (item.classList.contains("is-open")) {
      setFaqHeight(item, true);
    }

    const button = item.querySelector(".faq-question");
    if (!button) return;

    button.addEventListener("click", () => {
      const isCurrentlyOpen = item.classList.contains("is-open");
      faqItems.forEach((other) => {
        if (other !== item) setFaqHeight(other, false);
      });
      setFaqHeight(item, !isCurrentlyOpen);
    });
  });

  window.addEventListener("resize", () => {
    faqItems.forEach((item) => {
      if (item.classList.contains("is-open")) {
        const answer = item.querySelector(".faq-answer");
        if (answer) answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  // Scroll Reveal Animation
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Show floating WhatsApp button only after scrolling past the hero CTA
  const waFloat = document.querySelector(".wa-float");
  if (waFloat) {
    const toggleWaFloat = () => {
      waFloat.classList.toggle("is-visible", window.scrollY > 360);
    };
    toggleWaFloat();
    window.addEventListener("scroll", toggleWaFloat, { passive: true });
  }
})();
