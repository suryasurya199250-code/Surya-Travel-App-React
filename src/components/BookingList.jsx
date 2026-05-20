import React from "react";

function BookingList({ bookings, deleteBooking }) {

  return (
    <div className="list-box">

      <h2>Booking List</h2>

      {bookings.length === 0 ? (
        <p>No bookings available</p>
      ) : (

        bookings.map((booking) => (

          <div className="card" key={booking.id}>

            <h3>{booking.name}</h3>

            <p>
              <strong>From:</strong> {booking.from}
            </p>

            <p>
              <strong>To:</strong> {booking.to}
            </p>

            <p>
              <strong>Vehicle:</strong> {booking.vehicle}
            </p>

            <button
              onClick={() => deleteBooking(booking.id)}
            >
              Delete
            </button>

          </div>

        ))
      )}

    </div>
  );
}

export default BookingList;
