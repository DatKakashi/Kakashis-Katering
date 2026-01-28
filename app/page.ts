
import DogBookingForm from "./DogBookingForm"; // no curly braces




export default function Home() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", padding: "2rem", backgroundColor: "#f5f5f5" }}>
      <header style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2.5rem", color: "#ff6b6b" }}>Kakashi’s Katering</h1>
        <p style={{ fontSize: "1.2rem", color: "#333" }}>
          Dog walking services and homemade baked goods, all in one place
        </p>
      </header>

      <DogBookingForm />

      <section style={{ backgroundColor: "#fff", padding: "1.5rem", borderRadius: "12px" }}>
        <h2 style={{ color: "#ff6b6b" }}>Dany Darling’s Delights</h2>
        <p>Fresh baked goods made with care. Browse and order online.</p>
        <button style={{
          padding: "0.5rem 1rem",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#ff6b6b",
          color: "#fff",
          cursor: "pointer"
        }}>View Menu</button>
      </section>
    </main>
  );
}

