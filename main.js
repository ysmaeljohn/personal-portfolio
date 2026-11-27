const toggle = document.querySelector(".theme-toggle");
toggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  toggle.setAttribute("aria-pressed", String(isDark));
  toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
});

const nav = document.querySelector(".nav");
const menuToggle = nav.querySelector(".menu-toggle");
const navLinks = nav.querySelector(".nav-links");

const setMenuOpen = (isOpen) => {
  nav.dataset.menuOpen = String(isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
};

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const communityTrack = document.querySelector(".community-track");
const communitySet = communityTrack.querySelector(".community-set");
const duplicateSet = communitySet.cloneNode(true);
duplicateSet.setAttribute("aria-hidden", "true");
communityTrack.appendChild(duplicateSet);

const updateCommunityMarqueeDuration = () => {
  const pixelsPerSecond = 60;
  const duration = communitySet.getBoundingClientRect().width / pixelsPerSecond;
  communityTrack.style.setProperty("--community-marquee-duration", `${duration}s`);
};

updateCommunityMarqueeDuration();
window.addEventListener("resize", updateCommunityMarqueeDuration);

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
});