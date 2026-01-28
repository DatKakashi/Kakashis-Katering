const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    ...formData,
    date: date?.toISOString().split("T")[0],
    time: selectedTime
  };

  try {
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error("Failed to submit booking");

    setSubmitted(true);
    alert("Booking submitted! You will receive a confirmation email soon.");
  } catch (err) {
    console.error(err);
    alert("Error submitting booking. Check console.");
  }
};
