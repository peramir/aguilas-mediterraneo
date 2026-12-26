const discoverButton = document.querySelector(".discover-button");
const discoverPanel = document.querySelector("#discover-panel");
const closeButton = document.querySelector(".close-button");

function setPanelOpen(isOpen) {
  discoverPanel.hidden = !isOpen;
  discoverButton.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    discoverPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    closeButton.focus({ preventScroll: true });
  } else {
    discoverButton.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

discoverButton.addEventListener("click", () => {
  setPanelOpen(discoverPanel.hidden);
});

closeButton.addEventListener("click", () => {
  setPanelOpen(false);
});
