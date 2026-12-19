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

  // Interactive Pack Calculator
  const qtyButtons = document.querySelectorAll(".qty-btn");
  const districtSelect = document.getElementById("calc-district");
  const packNameEl = document.getElementById("calc-pack-name");
  const totalEl = document.getElementById("calc-total");
  const unitEl = document.getElementById("calc-unit-detail");
  const savingsEl = document.getElementById("calc-savings");
  const calcWaBtn = document.getElementById("calc-wa-btn");

  let selectedQty = 2;

  function formatUnit(amount) {
    return Number.isInteger(amount) ? `S/ ${amount}` : `S/ ${amount.toFixed(2)}`;
  }

  function updateCalculator() {
    const data = PACK_DATA[selectedQty];
    const district = districtSelect ? districtSelect.value : "Lima";
    const isPlus = selectedQty === 5;

    if (packNameEl) packNameEl.textContent = data.name;
    if (totalEl) totalEl.textContent = isPlus ? `Desde S/ ${data.total}` : `S/ ${data.total}`;
    if (unitEl) {
      unitEl.textContent = `${formatUnit(data.unit)} por equipo · Todo incluido`;
    }
    if (savingsEl) savingsEl.innerHTML = data.savingsText;

    if (calcWaBtn) {
      const priceLabel = isPlus ? `desde S/ ${data.total}` : `S/ ${data.total}`;
      const message = `Hola RÍO BRAVO SMART COLD, quiero agendar el ${data.name} en ${district} (${priceLabel}).`;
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
