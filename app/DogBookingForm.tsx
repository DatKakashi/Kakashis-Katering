"use client";

import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function DogBookingForm() {
  const [date, setDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Log data in console for now
    console.log({ ...formData, date, time: selectedTime });

    // Optional: Formspree submission (uncomment and replace YOUR_FORM_ID)
    /*
    fetch("https://formspree.io/f/YOUR_FORM_ID", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...formData, date, time: selectedTime }),
    })
      .then(() => setSubmitted(true))
      .catch((err) => alert("Error sending form: " + err));
    */

    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", address: "" });
    setDate(null);
    setSelectedTime("");
  };

  const inputStyle = {
    backgroundColor: "#fff",
    color: "#000",
    border: "1px solid #ccc",
    padding: "0.5rem",
    marginBottom: "0.5rem",
    borderRadius: "4px",
    width: "100%",
    boxSizing: "border-box" as const,
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "400px", margin: "0 auto" }}>
      <input
        style={inputStyle}
        placeholder="Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
      />
      <input
        style={inputStyle}
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        required
      />
      <input
        style={inputStyle}
        placeholder="Phone"
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        required
      />
      <input
        style={inputStyle}
        placeholder="Address"
        value={formData.address}
        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
        required
      />
      <DatePicker
        selected={date}
        onChange={setDate}
        placeholderText="Select date"
        className="datepicker"
        style={{ ...inputStyle, padding: "0.5rem" }}
      />
      <select
        style={inputStyle}
        value={selectedTime}
        onChange={(e) => setSelectedTime(e.target.value)}
        required
      >
        <option value="">Select time</option>
        {Array.from({ length: 9 }, (_, i) => 14 + i).map((h) => (
          <option key={h} value={`${h}:00`}>
            {h}:00
          </option>
        ))}
      </select>
      <button
        type="submit"
        style={{ ...inputStyle, backgroundColor: "#ff6b6b", color: "#fff", cursor: "pointer" }}
      >
        Book a Walk
      </button>
      {submitted && (
        <p style={{ color: "#000", fontWeight: "bold", marginTop: "1rem", textAlign: "center" }}>
          Booking submitted! Check your console for info.
        </p>
      )}
    </form>
  );
}
