const toggle = document.querySelector(".theme-toggle");
toggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  toggle.setAttribute("aria-pressed", String(isDark));
  toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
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