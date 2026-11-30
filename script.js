const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const estimator = document.querySelector("[data-estimator]");
const estimateOutput = document.querySelector("[data-estimate-output]");
const serviceButtons = document.querySelectorAll("[data-service]");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 40);
}

function updateEstimate() {
  const formData = new FormData(estimator);
  const service = formData.get("service");
  const size = formData.get("size");
  const frequency = formData.get("frequency");
  const hasExtras = formData.has("extras");

  const serviceBase = {
    "Home Cleaning": 120,
    "Deep Cleaning": 210,
    "Move-In / Move-Out": 260,
    "Office Cleaning": 180
  };

  const sizeMultiplier = {
    small: 0.85,
    medium: 1,
    large: 1.35
  };

  const frequencyDiscount = {
    once: 1,
    weekly: 0.82,
    biweekly: 0.9,
    monthly: 0.96
  };

  let low = serviceBase[service] * sizeMultiplier[size] * frequencyDiscount[frequency];

  if (hasExtras) {
    low += 45;
  }

  const high = low + 55;
  estimateOutput.textContent = `$${Math.round(low)} - $${Math.round(high)}`;
}

function animateCount(element) {
  const target = Number(element.dataset.count);
  const duration = 900;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.round(target * progress);
    element.textContent = value;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add("visible");

    entry.target.querySelectorAll("[data-count]").forEach((counter) => {
      if (!counter.dataset.animated) {
        counter.dataset.animated = "true";
        animateCount(counter);
      }
    });

    revealObserver.unobserve(entry.target);
  });
}, {
  threshold: 0.16
});

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

window.addEventListener("scroll", updateHeader);
updateHeader();

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.tagName !== "A") return;
  nav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
});

estimator.addEventListener("change", updateEstimate);
updateEstimate();

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    estimator.elements.service.value = button.dataset.service;
    updateEstimate();
    document.querySelector("#estimate").scrollIntoView({ behavior: "smooth" });
  });
});
