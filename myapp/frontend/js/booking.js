// booking.js
//
// Handles the "Book a Room" form on booking.html.
// Use rooms.js as your reference for how to fetch data and build
// HTML with template strings.

async function populateRoomSelect() {
  const select = document.getElementById("room-select");

  const rooms = await getRooms();

  rooms.forEach((room) => {
    const option = document.createElement("option");

    option.value = room.id;
    option.textContent = room.name;

    select.appendChild(option);
  });
}


async function handleBookingSubmit(event) {
  event.preventDefault();

  const statusEl = document.getElementById("form-status");

  const roomId = document.getElementById("room-select").value;
  const clubName = document.getElementById("club-name").value;
  const date = document.getElementById("date").value;
  const startTime = document.getElementById("start-time").value;
  const endTime = document.getElementById("end-time").value;
  const purpose = document.getElementById("purpose").value;

  const bookingData = {
    roomId: roomId,
    clubName: clubName,
    date: date,
    startTime: startTime,
    endTime: endTime,
    purpose: purpose
  };

  await createBooking(bookingData);

  statusEl.textContent = "Booking submitted successfully!";
  statusEl.className = "status-message success";

  event.target.reset();
}

document.addEventListener("DOMContentLoaded", () => {
  populateRoomSelect();
  document
    .getElementById("booking-form")
    .addEventListener("submit", handleBookingSubmit);
});
