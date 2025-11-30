import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const LoginPage = () => {
  const [aadharCardNumber, setAadharCardNumber] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
        const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/user/login`;
        const response = await axios.post(apiUrl, { aadharCardNumber, password });

      const token = response.data.token;
      localStorage.setItem("token", token);

      alert("Login Successful!");
      // Use window.location.href to trigger a full refresh which updates the Navbar
      window.location.href = "/";
    } catch (err) {
      const errorMessage = err.response?.data?.error || "Invalid credentials.";
      setError(errorMessage);
      console.error("Login Error:", err);
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Aadhar Card Number"
          value={aadharCardNumber}
          onChange={(e) => setAadharCardNumber(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="error-message">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginPage;
