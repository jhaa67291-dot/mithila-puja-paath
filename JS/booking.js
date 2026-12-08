const bookingModal = document.getElementById("bookingModal");
const bookingForm = document.getElementById("bookingForm");
const bookingService = document.getElementById("bookingService");
const closeModal = document.getElementById("closeModal");

pujaServices.forEach(service => {
  const option = document.createElement("option");
  option.value = service.name;
  option.textContent = service.name;
  bookingService.appendChild(option);
});

function openBooking(serviceName = "") {
  if (typeof window.closeMobileNav === "function") window.closeMobileNav();
  bookingModal.classList.add("show");
  bookingModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  bookingService.value = pujaServices.some(item => item.name === serviceName) ? serviceName : "";
  if (serviceName && !pujaServices.some(item => item.name === serviceName)) {
    const option = document.createElement("option");
    option.value = serviceName;
    option.textContent = serviceName;
    bookingService.appendChild(option);
    bookingService.value = serviceName;
  }
}
function hideBooking() {
  bookingModal.classList.remove("show");
  bookingModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.addEventListener("click", event => {
  const button = event.target.closest("[data-booking]");
  if (button) openBooking(button.dataset.booking);
});
closeModal.addEventListener("click", hideBooking);
bookingModal.addEventListener("click", event => {
  if (event.target === bookingModal) hideBooking();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") hideBooking();
});

bookingForm.querySelector('[name="date"]').min = new Date().toISOString().split("T")[0];
bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  const data = new FormData(bookingForm);
  const message = [
    "॥ जय श्री गणेशाय नमः ॥",
    "*मिथिला पूजा पाठ - नई बुकिंग पूछताछ*",
    "",
    `*नाम:* ${data.get("name")}`,
    `*मोबाइल:* ${data.get("phone")}`,
    `*पूजा / सेवा:* ${data.get("service")}`,
    `*पसंदीदा तिथि:* ${data.get("date")}`,
    `*पूजा का माध्यम:* ${data.get("mode")}`,
    `*शहर / पता:* ${data.get("address")}`,
    `*गोत्र / अन्य जानकारी:* ${data.get("notes") || "नहीं दिया गया"}`,
    "",
    "कृपया पूजा की उपलब्धता एवं दक्षिणा की जानकारी दें।",
    "धन्यवाद।"
  ].join("\n");
  const whatsappURL = `https://wa.me/917903604342?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank", "noopener,noreferrer");
  hideBooking();
});