"use client"; // must be at the top if using hooks in child components

import DogBookingForm from "./DogBookingForm";

export default function Home() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", padding: "2rem", backgroundColor: "#f5f5f5" }}>
      <header style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2.5rem", color: "#ff6b6b" }}>Kakashi's Katering</h1>
        <p style={{ fontSize: "1.2rem", color: "#333" }}>Book a dog walk or order baked goods!</p>
      </header>

      <DogBookingForm />

      <section style={{ backgroundColor: "#fff", padding: "1.5rem", borderRadius: "12px" }}>
        <h2 style={{ color: "#ff6b6b" }}>Dany Darling's Delights</h2>
      </section>
    </main>
  );
}
