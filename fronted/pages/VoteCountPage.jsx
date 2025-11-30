import React, { useState, useEffect } from 'react';
import axios from 'axios';

const VoteCountPage = () => {
    const [voteData, setVoteData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchVoteCount = async () => {
            try {
                const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/candidate/vote/count`;
                const response = await axios.get(apiUrl);
                setVoteData(response.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch vote counts. Please try again later.');
                setLoading(false);
                console.error('Error fetching vote counts:', err);
            }
        };

        fetchVoteCount();
    }, []);

    if (loading) return <p style={{ textAlign: 'center' }}>Loading results...</p>;
    if (error) return <p style={{ textAlign: 'center', color: 'red' }}>{error}</p>;

    return (
        <div className="vote-count-container">
            <h2>Election Results 📊</h2>
            <ul className="vote-list">
                {voteData.map((candidate, index) => (
                    <li key={index} className="vote-item">
                        <span className="party-name">{candidate.party}</span>
                        <span className="vote-count">{candidate.count}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default VoteCountPage;