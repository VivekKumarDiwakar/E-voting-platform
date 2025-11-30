import React, { useState } from "react";
import axios from "axios";

const AdminDashboard = () => {

  const [candidateData, setCandidateData] = useState({
    name: "",
    party: "",
    age: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setCandidateData({ ...candidateData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("You must be logged in as an admin.");
        return;
      }

      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/candidate`;
      const response = await axios.post(apiUrl, candidateData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessage("Candidate added successfully!");
     
      setCandidateData({ name: "", party: "", age: "" });
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to add candidate.";
      setError(errorMessage);
      console.error("Add candidate error:", err);
    }
  };

  return (
    <div className="form-container">
      <h2>Admin Dashboard 🔑</h2>
      <form onSubmit={handleSubmit}>
        <h3>Add New Candidate</h3>
        <input
          type="text"
          name="name"
          placeholder="Candidate Name"
          value={candidateData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="party"
          placeholder="Candidate Party"
          value={candidateData.party}
          onChange={handleChange}
          required
        />
        {/* ✅ 3. Add the input field for age */}
        <input
          type="number"
          name="age"
          placeholder="Candidate Age"
          value={candidateData.age}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Candidate</button>
        {message && (
          <p style={{ color: "green", textAlign: "center" }}>{message}</p>
        )}
        {error && <p className="error-message">{error}</p>}
      </form>
    </div>
  );
};

export default AdminDashboard;
