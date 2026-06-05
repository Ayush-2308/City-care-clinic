const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const headerCall = document.querySelector(".header-call");
const bookingForm = document.querySelector("#bookingForm");
const bookingNote = document.querySelector("#bookingNote");
const contactForm = document.querySelector("#contactForm");
const contactNote = document.querySelector("#contactNote");
const dateInput = document.querySelector('input[name="date"]');

if (dateInput) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.value = tomorrow.toISOString().slice(0, 10);
  dateInput.min = new Date().toISOString().slice(0, 10);
}

navToggle?.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  nav?.classList.toggle("is-open", !isOpen);
  headerCall?.classList.toggle("is-open", !isOpen);
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle?.setAttribute("aria-expanded", "false");
    nav?.classList.remove("is-open");
    headerCall?.classList.remove("is-open");
  });
});

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const doctor = data.get("doctor");
  const time = data.get("time");
  bookingNote.textContent = `Thank you. Your ${time} request with ${doctor} has been received. Our coordinator will confirm by WhatsApp shortly.`;
  bookingNote.classList.add("success");
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  contactNote.textContent = "Thank you. The clinic desk has received your enquiry and will respond during working hours.";
});
