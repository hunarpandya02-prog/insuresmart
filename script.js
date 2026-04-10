// ---------------- PLAN DATA ----------------
const plans = [
  { name: "HDFC Ergo Optima Secure", company: "HDFC Ergo", base: 8000 },
  { name: "ICICI Lombard Elevate", company: "ICICI Lombard", base: 9000 },
  { name: "Niva Bupa ReAssure", company: "Niva Bupa", base: 8500 },
  { name: "Care Supreme", company: "Care Health", base: 7500 },
  { name: "Star Health Family Optima", company: "Star Health", base: 7000 }
];

// ---------------- OFFICIAL LINKS ----------------
const planLinks = {
  "HDFC Ergo Optima Secure": "https://www.hdfcergo.com/health-insurance/optima-secure",
  "ICICI Lombard Elevate": "https://www.icicilombard.com/health-insurance",
  "Niva Bupa ReAssure": "https://www.nivabupa.com/health-insurance-plans/reassure.html",
  "Care Supreme": "https://www.careinsurance.com/health-insurance-plans/care-supreme.html",
  "Star Health Family Optima": "https://www.starhealth.in/health-insurance/family-optima"
};

// ---------------- SCROLL FUNCTION ----------------
function scrollToForm() {
  document.getElementById("form").scrollIntoView({ behavior: "smooth" });
}

// ---------------- TAX CALCULATOR ----------------
function calculateTax() {
  const age = parseInt(document.getElementById("taxAge").value);
  const premium = parseInt(document.getElementById("taxPremium").value);

  let limit = age >= 60 ? 50000 : 25000;
  let deduction = Math.min(premium, limit);

  document.getElementById("taxResult").innerText =
    `You can claim ₹${deduction} tax deduction under 80D`;
}

// ---------------- RECOMMEND FUNCTION ----------------
function recommend() {
  const age = parseInt(document.getElementById("age").value) || 30;
  const family = parseInt(document.getElementById("family").value) || 1;
  const cityFactor = parseFloat(document.getElementById("city").value) || 1;

  const companyFilter = document.getElementById("companyFilter").value;
  const priceFilter = document.getElementById("priceFilter").value;

  const plansDiv = document.getElementById("plans");
  plansDiv.innerHTML = "";

  plans.forEach(plan => {
    // Premium logic
    let premium = plan.base + (age * 120) + (family * 600);
    premium = Math.round(premium * cityFactor);

    // Apply company filter
    if (companyFilter !== "all" && plan.company !== companyFilter) return;

    // Apply price filter
    if (priceFilter === "low" && premium > 10000) return;
    if (priceFilter === "high" && premium <= 10000) return;

    // Create plan card
    plansDiv.innerHTML += `
      <div class="plan-card">
        <h3>${plan.name}</h3>
        <p><strong>Company:</strong> ${plan.company}</p>
        <p><strong>Estimated Premium:</strong> ₹${premium}</p>
        
        <a href="${planLinks[plan.name]}" target="_blank">
          <button class="buy-btn">Buy Now</button>
        </a>
      </div>
    `;
  });
}

// Auto load plans on page load
window.onload = recommend;