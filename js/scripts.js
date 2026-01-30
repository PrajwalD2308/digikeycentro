/* =========================
   GLOBAL SITE SCRIPT
   DigiKey Centro
========================= */

document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     FOOTER REVEAL ANIMATION
  ========================= */
  const footer = document.querySelector(".premium-footer");
  if (footer && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            footer.classList.add("footer-visible");
            footerObserver.unobserve(footer);
          }
        });
      },
      { threshold: 0.2 },
    );
    footerObserver.observe(footer);
  }

  /* =========================
     STICKY HEADER
  ========================= */
  const header = document.querySelector(".navbar");

  /* =========================
     BACK TO TOP
  ========================= */
  const backToTop = document.querySelector(".back-to-top-btn");

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 300);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* =========================
     PRICING SWITCH
  ========================= */
  const pricingSwitch = document.getElementById("js-contcheckbox");
  if (pricingSwitch) {
    pricingSwitch.addEventListener("change", () => {
      document.querySelectorAll(".monthly-price").forEach((el) => {
        el.style.display = pricingSwitch.checked ? "none" : "block";
      });

      document.querySelectorAll(".yearly-price").forEach((el) => {
        el.style.display = pricingSwitch.checked ? "block" : "none";
      });
    });
  }

  /* =========================
     COUNTER ANIMATION
  ========================= */
  function runCounter(id, end) {
    const el = document.getElementById(id);
    if (!el) return;

    let current = 0;
    const step = Math.ceil(end / 60);
    const interval = setInterval(() => {
      current += step;
      if (current >= end) {
        el.textContent = end;
        clearInterval(interval);
      } else {
        el.textContent = current;
      }
    }, 30);
  }

  runCounter("count1", 500);
  runCounter("count2", 1000);
  runCounter("count3", 200);
});

/* =========================
     🔥 HEADER TOGGLE (DIGITAL LATTE STYLE)
     (EVENT DELEGATION – SAFE)
  ========================= */
document.addEventListener("click", function (e) {
  const menu = document.getElementById("slideMenu");
  const toggle = document.getElementById("menuToggle");
  const closeBtn = document.getElementById("menuCloseBtn");

  // OPEN
  if (e.target.closest("#menuToggle")) {
    menu.classList.add("active");
    toggle.style.display = "none";
    closeBtn.style.display = "block";
  }

  // CLOSE (X)
  if (e.target.closest("#menuCloseBtn")) {
    menu.classList.remove("active");
    toggle.style.display = "block";
    closeBtn.style.display = "none";
  }

  // AUTO CLOSE ON MENU CLICK
  if (e.target.closest(".menu-links a")) {
    menu.classList.remove("active");
    toggle.style.display = "block";
    closeBtn.style.display = "none";
  }
});
// MOBILE DROPDOWN TOGGLE
document.addEventListener("click", function (e) {
  const dropdownLink = e.target.closest(".dropdown > a");

  if (!dropdownLink) return;

  // Mobile only
  if (window.innerWidth <= 768) {
    e.preventDefault();
    const parent = dropdownLink.parentElement;
    parent.classList.toggle("open");
  }
});
document.addEventListener("click", function (e) {
  if (window.innerWidth <= 768 && e.target.closest(".menu-links a")) {
    document.getElementById("slideMenu")?.classList.remove("active");
    document.getElementById("menuToggle").style.display = "block";
    document.getElementById("menuCloseBtn").style.display = "none";
  }
});

// PROMO CARD REVEAL
const promoCards = document.querySelectorAll(".single-promo-2");

const promoObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
      }
    });
  },
  { threshold: 0.2 },
);

promoCards.forEach((card) => promoObserver.observe(card));
/* =========================
   SCROLL ANIMATION (GLOBAL)
========================= */
const animatedSections = document.querySelectorAll(".animate-section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 },
);

animatedSections.forEach((section) => observer.observe(section));

/* =========================
   SERVICES – EXPERTISE ROTATOR
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const words = ["DESIGN", "DEVELOPMENT", "DIGITAL", "PRODUCTION"];

  const wordEl = document.getElementById("expertiseWord");
  if (!wordEl) return;

  let index = 0;

  setInterval(() => {
    wordEl.classList.add("fade-out");

    setTimeout(() => {
      index = (index + 1) % words.length;
      wordEl.textContent = words[index];
      wordEl.classList.remove("fade-out");
      wordEl.classList.add("fade-in");
    }, 600);
  }, 2000);
});

/* =========================
   CONTACT FORM – WHATSAPP
   (SAFE)
========================= */
const contactSubmit = document.getElementById("contactSubmit");
if (contactSubmit) {
  contactSubmit.addEventListener("click", function () {
    const name = document.getElementById("fullName")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const phone = document.getElementById("phone")?.value.trim();
    const interest = document.getElementById("interest")?.value;
    const message = document.getElementById("message")?.value.trim();

    if (!name || !email || !phone) {
      alert("Please fill all required fields.");
      return;
    }

    const whatsappMessage =
      `Hello DigiKey Centro,%0A%0A` +
      `👤 Name: ${name}%0A` +
      `📧 Email: ${email}%0A` +
      `📞 Phone: ${phone}%0A` +
      `🎯 Interested In: ${interest}%0A%0A` +
      `💬 Message:%0A${message || "No additional message"}`;

    const whatsappNumber = "919226766584";
    window.open(
      `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
      "_blank",
    );
  });
}

/* =========================
   QUICK ACTION BUTTONS
   (SAFE)
========================= */
const whatsappNumber = "919226766584";

const businessBtn = document.getElementById("businessConsultBtn");
if (businessBtn) {
  businessBtn.addEventListener("click", function () {
    const message =
      `Hello DigiKey Centro 👋%0A%0A` +
      `I would like to book a *Free Business Consultation*.%0A%0A` +
      `Please guide me on:%0A` +
      `• Digital Marketing Strategy%0A` +
      `• Lead Generation & Growth%0A` +
      `• Online Branding`;

    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  });
}

const careerBtn = document.getElementById("careerCounselBtn");
if (careerBtn) {
  careerBtn.addEventListener("click", function () {
    const message =
      `Hello DigiKey Centro 👋%0A%0A` +
      `I would like to book *Free Career Counseling*.%0A%0A` +
      `• Course Selection%0A` +
      `• Career Guidance%0A` +
      `• Job Opportunities`;

    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  });
}
