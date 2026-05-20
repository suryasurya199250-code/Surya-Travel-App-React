import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import BookingForm from "./components/BookingForm";
import BookingList from "./components/BookingList";

function App() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    console.log("Travel Management App Loaded");
  }, []);

  const addBooking = (booking) => {
    setBookings([...bookings, booking]);
  };

  const deleteBooking = (id) => {
    const updatedBookings =
      bookings.filter((booking) => booking.id !== id);

    setBookings(updatedBookings);
  };

  return (
    <div>

      <Header />

      <div className="container">

        <BookingForm addBooking={addBooking} />

        <BookingList
          bookings={bookings}
          deleteBooking={deleteBooking}
        />

      </div>

    </div>
  );
}

export default App;
