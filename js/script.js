// TravelGo — simple frontend interactions (no backend required).
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

// Destination search filters the destination cards on this page.
document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  const query = document.getElementById("destinationSearch").value.trim().toLowerCase();
  const cards = [...document.querySelectorAll(".destination-card")];
  let visible = 0;

  cards.forEach(card => {
    const match = !query || card.dataset.search.includes(query);
    card.hidden = !match;
    if (match) visible++;
  });

  document.getElementById("noResults").hidden = visible !== 0;
  document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
});

// Clicking a stay/package fills the booking form automatically.
document.querySelectorAll(".book-stay, .book-package").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("bookingPlace").value = button.dataset.stay || button.dataset.package;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    showToast("Selected: " + (button.dataset.stay || button.dataset.package));
  });
});

// Demo booking requests are saved in this browser using localStorage.
document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();

  const booking = {
    id: Date.now(),
    name: document.getElementById("guestName").value.trim(),
    email: document.getElementById("guestEmail").value.trim(),
    place: document.getElementById("bookingPlace").value.trim(),
    date: document.getElementById("bookingDate").value,
    guests: document.getElementById("guestCount").value,
    status: "Pending"
  };

  const bookings = JSON.parse(localStorage.getItem("travelgoBookings") || "[]");
  bookings.push(booking);
  localStorage.setItem("travelgoBookings", JSON.stringify(bookings));

  document.getElementById("formMessage").textContent =
    "Thanks, " + booking.name + "! Your demo booking request has been saved in this browser.";
  event.target.reset();
  showToast("Booking request saved successfully!");
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.travelGoToastTimer);
  window.travelGoToastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

// Prevent selecting dates in the past.
const today = new Date().toISOString().split("T")[0];
["travelDate", "bookingDate"].forEach(id => {
  document.getElementById(id).min = today;
});
