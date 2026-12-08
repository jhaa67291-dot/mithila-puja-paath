const servicesGrid = document.getElementById("servicesGrid");
const searchInput = document.getElementById("serviceSearch");
const serviceCount = document.getElementById("serviceCount");
const categoryButtons = document.querySelectorAll(".service-cat");
let activeCategory = "all";

function renderServices(items) {
  servicesGrid.innerHTML = "";
  serviceCount.textContent = `${items.length} सेवाएँ`;
  if (!items.length) {
    servicesGrid.innerHTML = '<p class="no-results">कोई सेवा नहीं मिली। दूसरा शब्द खोजें या अन्य श्रेणी चुनें।</p>';
    return;
  }
  items.forEach((service) => {
    const originalIndex = pujaServices.indexOf(service) + 1;
    const card = document.createElement("article");
    card.className = "service-card";
    card.innerHTML = `
      <div class="service-card-top">
        <span class="service-icon" aria-hidden="true">${service.icon}</span>
        <span class="service-number">सेवा ${String(originalIndex).padStart(2, "0")}</span>
      </div>
      <div class="service-card-body">
        <h3>${service.name}</h3>
        <p>${service.desc}</p>
      </div>
      <button type="button" data-booking="${service.name}">बुकिंग / जानकारी <span>↗</span></button>`;
    servicesGrid.appendChild(card);
  });
}

function applyServiceFilters() {
  const query = searchInput.value.trim().toLocaleLowerCase("hi");
  const filtered = pujaServices.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesQuery = `${item.name} ${item.desc}`.toLocaleLowerCase("hi").includes(query);
    return matchesCategory && matchesQuery;
  });
  renderServices(filtered);
}

renderServices(pujaServices);

searchInput.addEventListener("input", applyServiceFilters);
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    categoryButtons.forEach((item) => {
      const selected = item === btn;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    applyServiceFilters();
  });
});

// Mobile Drawer Navigation
const siteHeader = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mobileNavClose = document.getElementById("mobileNavClose");
const mainNav = document.getElementById("mainNav");
const navBackdrop = document.getElementById("navBackdrop");

function setMobileNav(open) {
  siteHeader.classList.toggle("menu-open", open);
  mainNav.classList.toggle("open", open);
  navBackdrop.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}

window.closeMobileNav = () => setMobileNav(false);

menuToggle.addEventListener("click", () => {
  setMobileNav(!mainNav.classList.contains("open"));
});
mobileNavClose.addEventListener("click", () => setMobileNav(false));
navBackdrop.addEventListener("click", () => setMobileNav(false));
mainNav.querySelectorAll("a, .nav-book").forEach((el) => {
  el.addEventListener("click", () => setMobileNav(false));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mainNav.classList.contains("open")) {
    setMobileNav(false);
  }
});

// Header Scroll Elevation & Active Section Highlight
const navLinks = [...mainNav.querySelectorAll('.nav-links a[href^="#"]')];
const observedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateScrollUI() {
  siteHeader.classList.toggle("scrolled", window.scrollY > 14);
  const scrollPos = window.scrollY + 135;
  let currentId = observedSections[0]?.id || "home";
  observedSections.forEach((section) => {
    if (section.offsetTop <= scrollPos) {
      currentId = section.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active-nav", link.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

document.getElementById("year").textContent = new Date().getFullYear();

// Background Devotional Music (mp3/mp3.mp3)
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

if (bgMusic && musicToggle) {
  bgMusic.volume = 0.45;
  let userPaused = false;

  const syncMusicUI = () => {
    const isPlaying = !bgMusic.paused;
    musicToggle.classList.toggle("playing", isPlaying);
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    if (musicLabel) {
      musicLabel.textContent = isPlaying ? "भजन चालू" : "भजन";
    }
  };

  const tryPlayMusic = () => {
    if (userPaused || !bgMusic.paused) return Promise.resolve();
    return bgMusic.play().then(syncMusicUI).catch(() => {
      syncMusicUI();
    });
  };

  const unlockEvents = ["pointerdown", "touchstart", "click", "keydown"];
  const handleFirstInteraction = (event) => {
    if (event.target.closest("#musicToggle")) return;
    tryPlayMusic();
    unlockEvents.forEach((evt) => document.removeEventListener(evt, handleFirstInteraction));
  };

  unlockEvents.forEach((evt) => {
    document.addEventListener(evt, handleFirstInteraction, { passive: true });
  });

  musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
      userPaused = false;
      bgMusic.play().then(syncMusicUI).catch(syncMusicUI);
    } else {
      userPaused = true;
      bgMusic.pause();
      syncMusicUI();
    }
  });

  bgMusic.addEventListener("play", syncMusicUI);
  bgMusic.addEventListener("pause", syncMusicUI);

  if (document.readyState === "complete") {
    tryPlayMusic();
  } else {
    window.addEventListener("load", tryPlayMusic, { once: true });
  }
}