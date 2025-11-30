import React from "react";
import axios from "axios";

const CandidateCard = ({ candidate, onVote }) => {
  const handleVote = async () => {
    try {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Please log in to vote.");
    return;
  }

  const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/candidate/vote/${candidate._id}`;
  const response = await axios.post(
    apiUrl,
    {},
    { headers: { 'Authorization': `Bearer ${token}` } }
  );

  alert(response.data.message);
  onVote();

} catch (err) {
  // This block will catch errors from the API call
  console.error("Voting error:", err);

  // Provide specific feedback to the user based on the error
  const errorMessage = err.response?.data?.message || 'An unexpected error occurred.';
  alert(errorMessage);
}
  };

  return (
    <div className="candidate-card">
      <h3>{candidate.name}</h3>
      <p>{candidate.party}</p>
      <button onClick={handleVote}>Vote</button>
    </div>
  );
};

export default CandidateCard;
