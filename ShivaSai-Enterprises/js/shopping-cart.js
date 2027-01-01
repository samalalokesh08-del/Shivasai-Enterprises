/* ==========================================================================
   Shiva Sai Enterprises — Quotation Shopping Cart & WhatsApp Integration
   ========================================================================== */

(function () {
  const STORAGE_KEY = "sse_quotation_cart_v4";
  const WHATSAPP_BASE = "https://wa.me/919010225000";

  let cart = loadCart();

  function loadCart() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getTotalQuantity() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  function addItem(product) {
    const qty = Math.max(1, parseInt(product.quantity, 10) || 1);
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        category: product.category,
        quantity: qty,
      });
    }
    saveCart();
    renderCart();
    if (window.SSE && typeof window.SSE.showToast === "function") {
      window.SSE.showToast(`Added "${product.name}" (Qty: ${qty}) to quotation cart.`);
    }
  }

  function updateQuantity(id, newQty) {
    const parsed = parseInt(newQty, 10);
    if (isNaN(parsed) || parsed <= 0) {
      removeItem(id);
      return;
    }
    const target = cart.find((item) => item.id === id);
    if (target) {
      target.quantity = parsed;
      saveCart();
      renderCart();
    }
  }

  function removeItem(id) {
    cart = cart.filter((item) => item.id !== id);
    saveCart();
    renderCart();
  }

  function clearCart() {
    cart = [];
    saveCart();
    renderCart();
  }

  function createCartItemElement(item) {
    const wrapper = document.createElement("div");
    wrapper.className = "cart-item";

    wrapper.innerHTML = `
      <div class="cart-item-info">
        <strong>${escapeHtml(item.name)}</strong>
        <small>${escapeHtml(item.category)} &bull; Price: Quotation Required</small>
      </div>
      <div class="cart-item-actions">
        <div class="qty-stepper">
          <button type="button" class="cart-dec" aria-label="Decrease quantity">&minus;</button>
          <input type="number" class="cart-qty-input" value="${item.quantity}" min="1" aria-label="Quantity for ${escapeHtml(item.name)}" />
          <button type="button" class="cart-inc" aria-label="Increase quantity">+</button>
        </div>
        <button type="button" class="remove-item-btn" aria-label="Remove ${escapeHtml(item.name)}">Remove</button>
      </div>
    `;

    wrapper.querySelector(".cart-dec").addEventListener("click", () => {
      updateQuantity(item.id, item.quantity - 1);
    });
    wrapper.querySelector(".cart-inc").addEventListener("click", () => {
      updateQuantity(item.id, item.quantity + 1);
    });
    wrapper.querySelector(".cart-qty-input").addEventListener("change", (e) => {
      updateQuantity(item.id, e.target.value);
    });
    wrapper.querySelector(".remove-item-btn").addEventListener("click", () => {
      removeItem(item.id);
    });

    return wrapper;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderCart() {
    const totalQty = getTotalQuantity();
    const navCount = document.getElementById("navCartCount");
    const totalBadge = document.getElementById("cartTotalQtyBadge");
    const drawerTotal = document.getElementById("drawerTotalQty");
    const mainContainer = document.getElementById("cartItemsContainer");
    const drawerContainer = document.getElementById("drawerCartItems");

    if (navCount) navCount.textContent = totalQty;
    if (totalBadge) totalBadge.textContent = `${totalQty} Total ${totalQty === 1 ? "Unit" : "Units"}`;
    if (drawerTotal) drawerTotal.textContent = `${totalQty} ${totalQty === 1 ? "Unit" : "Units"}`;

    [mainContainer, drawerContainer].forEach((container) => {
      if (!container) return;
      container.innerHTML = "";
      if (cart.length === 0) {
        container.innerHTML = `
          <div class="cart-empty">
            <p>Your quotation cart is currently empty.</p>
            <p class="small-text">Add products from the Products or 3D Showcase sections to build a quotation request.</p>
          </div>
        `;
      } else {
        cart.forEach((item) => container.appendChild(createCartItemElement(item)));
      }
    });
  }

  function openWhatsAppMessage(text) {
    const url = `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function initCartEvents() {
    // Product card steppers & Add to Cart buttons
    document.querySelectorAll(".product-card").forEach((card) => {
      const input = card.querySelector(".qty-input");
      const decBtn = card.querySelector(".qty-dec");
      const incBtn = card.querySelector(".qty-inc");
      const addBtn = card.querySelector(".add-to-cart-btn");

      if (decBtn && input) {
        decBtn.addEventListener("click", () => {
          const val = Math.max(1, (parseInt(input.value, 10) || 1) - 1);
          input.value = val;
        });
      }

      if (incBtn && input) {
        incBtn.addEventListener("click", () => {
          const val = Math.max(1, (parseInt(input.value, 10) || 1) + 1);
          input.value = val;
        });
      }

      if (addBtn) {
        addBtn.addEventListener("click", () => {
          addItem({
            id: addBtn.dataset.id,
            name: addBtn.dataset.name,
            category: addBtn.dataset.category,
            quantity: input ? input.value : 1,
          });
        });
      }
    });

    // Clear Cart
    const clearBtn = document.getElementById("clearCartBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (cart.length === 0) return;
        clearCart();
        if (window.SSE && window.SSE.showToast) {
          window.SSE.showToast("Quotation cart cleared.");
        }
      });
    }

    // Consolidated Cart Quotation WhatsApp Form
    const cartForm = document.getElementById("cartEnquiryForm");
    const cartError = document.getElementById("cartFormError");
    if (cartForm) {
      cartForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (cartError) cartError.textContent = "";

        if (cart.length === 0) {
          if (cartError) cartError.textContent = "Please add at least one product to your cart before requesting a quotation.";
          return;
        }

        const name = document.getElementById("cartCustomerName").value.trim();
        const phone = document.getElementById("cartCustomerPhone").value.trim();
        const notes = document.getElementById("cartAdditionalReq").value.trim();

        if (!name || !phone) {
          if (cartError) cartError.textContent = "Please enter both your name and phone number.";
          return;
        }

        const productLines = cart
          .map((item, idx) => `${idx + 1}. ${item.name} (${item.category}) — Qty: ${item.quantity}`)
          .join("\n");

        const message = [
          "Hello Shiva Sai Enterprises,",
          "I would like to request a quotation for the following packaging products:",
          "",
          `Customer Name: ${name}`,
          `Phone Number: ${phone}`,
          "",
          "Selected Products:",
          productLines,
          "",
          `Total Quantity: ${getTotalQuantity()} units`,
          `Pricing Status: Quotation Required`,
          notes ? `\nAdditional Requirements:\n${notes}` : "",
        ]
          .filter(Boolean)
          .join("\n");

        openWhatsAppMessage(message);
      });
    }

    // Standalone Direct Quotation Form (Contact Section)
    const directForm = document.getElementById("directEnquiryForm");
    const directError = document.getElementById("directFormError");
    if (directForm) {
      directForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (directError) directError.textContent = "";

        const name = document.getElementById("enquiryName").value.trim();
        const phone = document.getElementById("enquiryPhone").value.trim();
        const product = document.getElementById("enquiryProduct").value;
        const quantity = parseInt(document.getElementById("enquiryQuantity").value, 10);
        const notes = document.getElementById("enquiryNotes").value.trim();

        if (!name || !phone || !quantity || quantity < 1) {
          if (directError) directError.textContent = "Please complete your name, phone number, and a valid quantity.";
          return;
        }

        const message = [
          "Hello Shiva Sai Enterprises,",
          "I would like to submit a product quotation enquiry:",
          "",
          `Customer Name: ${name}`,
          `Phone Number: ${phone}`,
          `Selected Product: ${product}`,
          `Quantity: ${quantity}`,
          `Pricing Status: Quotation Required`,
          notes ? `\nAdditional Requirements:\n${notes}` : "",
        ]
          .filter(Boolean)
          .join("\n");

        openWhatsAppMessage(message);
      });
    }

    // Drawer toggle
    const drawer = document.getElementById("cartDrawer");
    const backdrop = document.getElementById("cartBackdrop");
    const openBtn = document.getElementById("openCartDrawerBtn");
    const closeBtn = document.getElementById("closeCartDrawerBtn");
    const proceedBtn = document.getElementById("proceedToQuotationBtn");

    function openDrawer() {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
    }

    function closeDrawer() {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }

    if (openBtn) openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);
    if (proceedBtn) proceedBtn.addEventListener("click", closeDrawer);
  }

  window.SSECart = {
    addItem,
    openWhatsAppMessage,
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderCart();
    initCartEvents();
  });
})();
