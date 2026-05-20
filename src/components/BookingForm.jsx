import React, { useState } from "react";

function BookingForm({ addBooking }) {

  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [vehicle, setVehicle] = useState("Bus");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      name.trim() === "" ||
      from.trim() === "" ||
      to.trim() === ""
    ) {
      setError("Please fill all fields");
      return;
    }

    const newBooking = {
      id: Date.now(),
      name,
      from,
      to,
      vehicle
    };

    addBooking(newBooking);

    setName("");
    setFrom("");
    setTo("");
    setVehicle("Bus");
    setError("");
  };

  return (
    <div className="form-box">

      <h2>Book Ticket</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Passenger Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="From"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />

        <input
          type="text"
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        <select
          value={vehicle}
          onChange={(e) => setVehicle(e.target.value)}
        >
          <option>Bus</option>
          <option>Car</option>
          <option>Bike</option>
        </select>

        <button type="submit">
          Add Booking
        </button>

      </form>

    </div>
  );
}

export default BookingForm;
