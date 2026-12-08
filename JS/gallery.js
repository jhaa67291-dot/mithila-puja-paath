const galleryGrid = document.getElementById("galleryGrid");
const galleryFilters = document.querySelectorAll(".gallery-filter");
const galleryLightbox = document.getElementById("galleryLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCount = document.getElementById("lightboxCount");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let activeGalleryItems = [];
let activeGalleryIndex = 0;
let lastGalleryTrigger = null;

function getVisibleGalleryItems() {
  return [...galleryGrid.querySelectorAll(".gallery-card:not([hidden])")];
}

function showGalleryImage(index) {
  if (!activeGalleryItems.length) return;
  activeGalleryIndex = (index + activeGalleryItems.length) % activeGalleryItems.length;
  const item = activeGalleryItems[activeGalleryIndex];
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.querySelector("img").alt;
  lightboxCaption.textContent = item.dataset.caption;
  lightboxCount.textContent = `${activeGalleryIndex + 1} / ${activeGalleryItems.length}`;
}

function openGallery(item) {
  activeGalleryItems = getVisibleGalleryItems();
  activeGalleryIndex = activeGalleryItems.indexOf(item);
  lastGalleryTrigger = item;
  showGalleryImage(activeGalleryIndex);
  galleryLightbox.classList.add("open");
  galleryLightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeGallery() {
  galleryLightbox.classList.remove("open");
  galleryLightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lightboxImage.src = "";
  if (lastGalleryTrigger) lastGalleryTrigger.focus();
}

function syncGalleryFilterCounts() {
  const cards = [...galleryGrid.querySelectorAll(".gallery-card")];
  galleryFilters.forEach(button => {
    const badge = button.querySelector("span");
    if (!badge) return;
    const filter = button.dataset.filter;
    const count = filter === "all"
      ? cards.length
      : cards.filter(card => card.dataset.category === filter).length;
    badge.textContent = String(count).padStart(2, "0");
  });
}

syncGalleryFilterCounts();

galleryFilters.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    galleryFilters.forEach(filterButton => {
      const selected = filterButton === button;
      filterButton.classList.toggle("active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    galleryGrid.querySelectorAll(".gallery-card").forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

galleryGrid.addEventListener("click", event => {
  const item = event.target.closest(".gallery-card");
  if (item) openGallery(item);
});
lightboxClose.addEventListener("click", closeGallery);
lightboxPrev.addEventListener("click", () => showGalleryImage(activeGalleryIndex - 1));
lightboxNext.addEventListener("click", () => showGalleryImage(activeGalleryIndex + 1));
galleryLightbox.addEventListener("click", event => {
  if (event.target === galleryLightbox) closeGallery();
});
document.addEventListener("keydown", event => {
  if (!galleryLightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeGallery();
  if (event.key === "ArrowLeft") showGalleryImage(activeGalleryIndex - 1);
  if (event.key === "ArrowRight") showGalleryImage(activeGalleryIndex + 1);
});

let touchStartX = 0;
galleryLightbox.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });
galleryLightbox.addEventListener("touchend", event => {
  if (!galleryLightbox.classList.contains("open")) return;
  const deltaX = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(deltaX) > 45) {
    showGalleryImage(activeGalleryIndex + (deltaX < 0 ? 1 : -1));
  }
}, { passive: true });
