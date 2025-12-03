import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/topfreelancers.css"; // Optional: Create this for custom styling

const TopFreelancers = () => {
  const [freelancers, setFreelancers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTopFreelancers = async () => {
      try {
        // Mock API call; replace with your backend endpoint (e.g., /api/top-freelancers)
        const response = await axios.get("http://localhost:5000/api/top-freelancers", {
          // Add token if required (e.g., headers: { Authorization: `Bearer ${user.token}` })
        });
        setFreelancers(response.data);
      } catch (err) {
        setError("Failed to fetch top freelancers. Please try again later.");
        console.error("Error fetching top freelancers:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTopFreelancers();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger text-center mt-5" role="alert">
        {error}
        <button
          className="btn btn-secondary mt-2"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4" style={{ color: "#d68a33" }}>
        Top Freelancers
      </h1>
      {freelancers.length > 0 ? (
        <div className="row">
          {freelancers.map((freelancer, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{freelancer.name}</h5>
                  <p className="card-text">
                    <strong>Email:</strong> {freelancer.email}
                  </p>
                  {freelancer.additionalInfo && (
                    <p className="card-text">
                      <strong>Info:</strong> {freelancer.additionalInfo}
                    </p>
                  )}
                  <p className="card-text">
                    <strong>Rating:</strong> {freelancer.rating || "N/A"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center">No top freelancers available.</p>
      )}
    </div>
  );
};

export default TopFreelancers;