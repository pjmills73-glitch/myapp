// my-bookings.js
//
// Renders the list of bookings on my-bookings.html and lets the
// user cancel a booking. Use rooms.js as your reference.

async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const bookings = await getBookings();

  if (bookings.length === 0) {
    container.innerHTML = "<p>No bookings found.</p>";
    return;
  }

  const html = bookings.map((booking) => {
    return `
      <div class="booking-item">
        <div>
          <h3>${booking.roomId}</h3>
          <p>Club: ${booking.clubName}</p>
          <p>Date: ${booking.date}</p>
          <p>Time: ${booking.startTime} - ${booking.endTime}</p>
          <p>Purpose: ${booking.purpose}</p>
        </div>
        <button class="cancel-button" data-id="${booking.id}">Cancel</button>
      </div>
    `;
  }).join("");

  container.innerHTML = html;
  const buttons = container.querySelectorAll(".cancel-button");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      handleCancelClick(button.dataset.id);
    });
  });
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  await renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);
