import React, { useState, useEffect } from "react";
import axios from "axios";
import CandidateCard from "../src/components/CandidateCard";

const HomePage = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCandidates = async () => {
    try {
      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/candidate`;
      const response = await axios.get(apiUrl);
      setCandidates(response.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch candidates.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleVoteSuccess = () => {
    console.log("Vote was successful, you can update UI here.");
  };

  if (loading) return <p>Loading candidates...</p>;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Candidates</h1>
      <div className="candidate-grid">
        {candidates.map((candidate) => (
          <CandidateCard
            key={candidate._id}
            candidate={candidate}
            onVote={handleVoteSuccess}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
