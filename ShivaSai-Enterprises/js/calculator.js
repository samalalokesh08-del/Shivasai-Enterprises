/* ==========================================================================
   Shiva Sai Enterprises — Material Area Calculator
   Formula: Area (m²) = Width (cm) × Length (cm) × Quantity ÷ 10,000
   ========================================================================== */

(function () {
  let latestEstimate = null;

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("materialCalcForm");
    const productSelect = document.getElementById("calcProductType");
    const widthInput = document.getElementById("calcWidth");
    const lengthInput = document.getElementById("calcLength");
    const qtyInput = document.getElementById("calcQuantity");
    const resetBtn = document.getElementById("calcResetBtn");
    const errorEl = document.getElementById("calcError");

    const areaValueEl = document.getElementById("calcAreaValue");
    const resProductEl = document.getElementById("resProductType");
    const resUnitAreaEl = document.getElementById("resUnitArea");
    const whatsappBtn = document.getElementById("sendCalcWhatsAppBtn");

    if (!form) return;

    function calculate() {
      errorEl.textContent = "";

      const productType = productSelect.value;
      const width = parseFloat(widthInput.value);
      const length = parseFloat(lengthInput.value);
      const quantity = parseInt(qtyInput.value, 10);

      if (isNaN(width) || width <= 0 || isNaN(length) || length <= 0 || isNaN(quantity) || quantity < 1) {
        errorEl.textContent = "Please enter positive values for width (cm), length (cm), and quantity.";
        whatsappBtn.disabled = true;
        latestEstimate = null;
        return;
      }

      const unitAreaM2 = (width * length) / 10000;
      const totalAreaM2 = (width * length * quantity) / 10000;

      areaValueEl.textContent = totalAreaM2.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
      });
      resProductEl.textContent = productType;
      resUnitAreaEl.textContent = `${unitAreaM2.toFixed(4)} m²`;
      whatsappBtn.disabled = false;

      latestEstimate = {
        productType,
        width,
        length,
        quantity,
        totalAreaM2,
      };
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      calculate();
    });

    resetBtn.addEventListener("click", () => {
      form.reset();
      errorEl.textContent = "";
      areaValueEl.textContent = "0.00";
      resProductEl.textContent = "—";
      resUnitAreaEl.textContent = "0.0000 m²";
      whatsappBtn.disabled = true;
      latestEstimate = null;
    });

    whatsappBtn.addEventListener("click", () => {
      if (!latestEstimate || !window.SSECart) return;

      const msg = [
        "Hello Shiva Sai Enterprises,",
        "I used the Material Area Calculator on your website and would like a quotation:",
        "",
        `Product Type: ${latestEstimate.productType}`,
        `Width: ${latestEstimate.width} cm`,
        `Length: ${latestEstimate.length} cm`,
        `Quantity: ${latestEstimate.quantity}`,
        `Estimated Material Area: ${latestEstimate.totalAreaM2.toFixed(4)} m²`,
        "(Dimensional estimate only — Price: Quotation Required)",
      ].join("\n");

      window.SSECart.openWhatsAppMessage(msg);
    });
  });
})();
