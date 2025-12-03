import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom"; // Add this import
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/dashboard.css";

const Dashboard = () => {
  const { user } = useAuth();
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserDetails = async () => {
      if (!user || !user.token) {
        setError("No authentication token found. Please log in again.");
        setLoading(false);
        return;
      }
      try {
        const response = await axios.get("http://localhost:5000/api/auth/user/profile", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setUserDetails(response.data);
      } catch (err) {
        setError(`Failed to fetch user details: ${err.response?.data.message || err.message}`);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserDetails();
  }, [user]);

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div>;
  if (error) return <div className="alert alert-danger text-center mt-5">{error}<button className="btn btn-secondary mt-2" onClick={() => window.location.reload()}>Retry</button></div>;

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4" style={{ color: "#d68a33" }}>Dashboard</h1>
      {userDetails && (
        <div className="card p-4 shadow-sm">
          <h2 className="card-title text-center mb-4">User Profile</h2>
          <div className="card-body">
            <p><strong>Name:</strong> {userDetails.name}</p>
            <p><strong>Email:</strong> {userDetails.email}</p>
            <p><strong>Role:</strong> {userDetails.role}</p>
            {userDetails.additionalInfo && <p><strong>Info:</strong> {userDetails.additionalInfo}</p>}
            {userDetails.role === "client" && <p><Link to="/post-job">Post a Job</Link></p>}
            {userDetails.role === "freelancer" && <p><Link to="/proposals">View Proposals</Link></p>}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;