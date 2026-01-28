"use client";

import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function DogBookingForm() {
  const [date, setDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", address: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ ...formData, date, time: selectedTime });
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name:e.target.value})} required />
      <input placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email:e.target.value})} required />
      <input placeholder="Phone" value={formData.phone} onChange={e => setFormData({...formData, phone:e.target.value})} required />
      <input placeholder="Address" value={formData.address} onChange={e => setFormData({...formData, address:e.target.value})} required />
      <DatePicker selected={date} onChange={setDate} />
      <select value={selectedTime} onChange={e => setSelectedTime(e.target.value)} required>
        <option value="">Select time</option>
        {Array.from({length:9}, (_,i)=>14+i).map(h => <option key={h} value={`${h}:00`}>{h}:00</option>)}
      </select>
      <button type="submit">Book a Walk</button>
      {submitted && <p>Booking submitted!</p>}
    </form>
  );
}
