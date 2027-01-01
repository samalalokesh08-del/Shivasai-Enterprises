/* ==========================================================================
   Shiva Sai Enterprises — Core UI Interactions, Filters, Lightbox & Reveal
   ========================================================================== */

(function () {
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  window.SSE = { showToast };

  document.addEventListener("DOMContentLoaded", () => {
    // Sticky navbar state
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
      if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 30);
    });

    // Mobile menu toggle
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Product category filter tabs
    const tabButtons = document.querySelectorAll(".tab-btn");
    const productCards = document.querySelectorAll(".product-card");
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.dataset.category;
        tabButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        productCards.forEach((card) => {
          const match = category === "all" || card.dataset.category === category;
          card.classList.toggle("hidden", !match);
        });
      });
    });

    // Manufacturing gallery filter
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryCards = document.querySelectorAll(".gallery-card");
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        galleryCards.forEach((card) => {
          const match = filter === "all" || card.dataset.group === filter;
          card.classList.toggle("hidden", !match);
        });
      });
    });

    // Graceful fallback when supplied business photographs have not been copied into assets/images/ yet
    document.querySelectorAll("img[data-fallback-label]").forEach((img) => {
      img.addEventListener("error", () => {
        const parent = img.parentElement;
        if (!parent || parent.querySelector(".img-placeholder")) return;
        const filename = img.dataset.fallbackLabel;
        img.style.display = "none";

        const placeholder = document.createElement("div");
        placeholder.className = "img-placeholder";
        placeholder.innerHTML = `
          <strong>Supplied Photograph Pending</strong>
          <span>Place original photo in:</span>
          <code>assets/images/${filename}</code>
        `;
        parent.appendChild(placeholder);
      });
    });

    // Lightbox for Manufacturing Gallery
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    galleryCards.forEach((card) => {
      card.addEventListener("click", () => {
        const img = card.querySelector("img");
        if (!img || img.style.display === "none") return;
        const title = card.querySelector("figcaption strong")?.textContent || img.alt;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = title;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      });
    });

    function closeLightbox() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    }

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });

    // Scroll reveal animations
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("visible"));
    }
  });
})();
