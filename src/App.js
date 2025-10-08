import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    rating: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Rating validation
    if (form.rating < 0 || form.rating > 5) {
      alert("Rating must be between 0 and 5!");
      return;
    }

    try {
      // Use your deployed backend URL here
      await axios.post(
        "https://feedback-appbackend-f8pk.onrender.com/api/feedback",
        form
      );
      alert("Thank you for your feedback! ");
      setForm({ name: "", email: "", rating: "", message: "" });
    } catch (error) {
      console.log(error.response || error); // for debugging
      alert("Failed to send feedback. Try again later!");
    }
  };

  return (
    <div className="app-container">
      <div className="feedback-card">
        <h2>Feedback Form </h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            type="number"
            placeholder="Rating (0–5)"
            value={form.rating}
            min="0"
            max="5"
            onChange={(e) => {
              const val = e.target.value;
              if (val >= 0 && val <= 5) setForm({ ...form, rating: val });
            }}
            required
          />

          <textarea
            placeholder="Write your feedback..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
          ></textarea>

          <button type="submit">Submit Feedback</button>
        </form>
      </div>
    </div>
  );
}

export default App;
