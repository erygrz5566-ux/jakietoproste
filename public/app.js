"use strict";

const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".navigation");
const mobileLayout = window.matchMedia("(max-width: 760px)");

function setMenu(open) {
  navigation.hidden = mobileLayout.matches && !open;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.querySelector(".icon").classList.toggle("i-menu", !open);
  menuButton.querySelector(".icon").classList.toggle("i-close", open);
}

function syncMenu() {
  menuButton.hidden = !mobileLayout.matches;
  setMenu(false);
}

syncMenu();
mobileLayout.addEventListener("change", syncMenu);
menuButton.addEventListener("click", () => setMenu(navigation.hidden));
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("pointerdown", (event) => {
  if (mobileLayout.matches && !event.target.closest(".header-inner")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileLayout.matches && !navigation.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.replace("is-pending", "is-visible");
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: 0.06 });

  for (const section of document.querySelectorAll(".reveal")) {
    if (section.getBoundingClientRect().top >= window.innerHeight) {
      section.classList.add("is-pending");
      revealObserver.observe(section);
    }
  }
}

const sampleDialog = document.querySelector("#sample-dialog");
const sampleLinks = [...document.querySelectorAll("[data-sample]")];
if (typeof sampleDialog.showModal === "function") {
  const image = document.querySelector("#sample-full");
  const title = document.querySelector("#sample-dialog-title");
  const position = document.querySelector("#sample-position");
  const previous = document.querySelector("#sample-prev");
  const next = document.querySelector("#sample-next");
  const zoom = document.querySelector("#sample-zoom");
  const scrollArea = document.querySelector(".sample-scroll");
  let current = 0;
  let opener;

  function setZoom(zoomed) {
    scrollArea.classList.toggle("is-zoomed", zoomed);
    zoom.setAttribute("aria-pressed", String(zoomed));
    scrollArea.scrollTo(0, 0);
  }

  function showPage(index) {
    current = index;
    const link = sampleLinks[index];
    const pageTitle = link.querySelector("strong").textContent;
    title.textContent = pageTitle;
    image.alt = link.querySelector("small").textContent + " e-booka. " + pageTitle;
    image.src = link.href;
    position.textContent = (index + 1) + " z " + sampleLinks.length;
    previous.disabled = index === 0;
    next.disabled = index === sampleLinks.length - 1;
    setZoom(false);
  }

  sampleLinks.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showPage(index);
      sampleDialog.showModal();
    });
  });
  previous.addEventListener("click", () => {
    showPage(current - 1);
    if (previous.disabled) next.focus();
  });
  next.addEventListener("click", () => {
    showPage(current + 1);
    if (next.disabled) previous.focus();
  });
  zoom.addEventListener("click", () => setZoom(zoom.getAttribute("aria-pressed") !== "true"));
  sampleDialog.addEventListener("close", () => opener?.focus());
}

function secureUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

const sale = window.ustawieniaSprzedazy ?? {};
const checkout = secureUrl(sale.linkKoszyka);
const price = document.querySelector("#cena");
const hasPrice = Number.isSafeInteger(sale.cenaWGroszach) && sale.cenaWGroszach > 0;
const delivery = sale.sposobDostawy?.trim();
if (hasPrice) {
  price.textContent = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(sale.cenaWGroszach / 100);
  price.classList.add("is-set");
}
if (checkout && hasPrice && delivery) {
  for (const button of document.querySelectorAll("[data-buy]")) button.href = checkout;
  document.querySelector("#status-sprzedazy").textContent = delivery;
  document.querySelector("#dostawa").textContent = delivery;
} else {
  const demo = document.querySelector("#demo-dialog");
  if (typeof demo.showModal === "function") {
    document.querySelector("[data-offer-buy]").addEventListener("click", (event) => {
      event.preventDefault();
      demo.showModal();
    });
    document.querySelector("#demo-sample").addEventListener("click", () => demo.close());
  }
}
if (sale.daneSprzedawcy?.trim()) document.querySelector("#sprzedawca").textContent = sale.daneSprzedawcy;
if (/^[^\s@?]+@[^\s@?]+\.[^\s@?]+$/.test(sale.emailSprzedawcy ?? "")) {
  const link = document.createElement("a");
  link.textContent = sale.emailSprzedawcy;
  link.href = "mailto:" + sale.emailSprzedawcy;
  document.querySelector("#kontakt").replaceChildren(link);
}
for (const details of document.querySelectorAll("[data-legal]")) {
  const url = secureUrl(sale[details.dataset.legal]);
  if (!url) continue;
  const link = document.createElement("a");
  link.href = url;
  link.textContent = details.querySelector("summary").textContent;
  link.className = "legal-link";
  details.replaceWith(link);
}
