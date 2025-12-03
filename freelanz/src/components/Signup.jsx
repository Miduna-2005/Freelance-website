import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../context/AuthContext";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!fullName.trim()) newErrors.fullName = "Full name is required.";
    if (username.length < 5) newErrors.username = "Username must be at least 5 characters.";
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email))
      newErrors.email = "Enter a valid email.";
    if (password.length < 8) newErrors.password = "Password must be at least 8 characters.";
    if (password !== confirmPassword) newErrors.confirmPassword = "Passwords do not match.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      const normalizedEmail = email.toLowerCase();
      console.log("Attempting signup with:", { fullName, email: normalizedEmail, password });
      try {
        const success = await signup(fullName, normalizedEmail, password); // Removed role
        console.log("Signup response:", success);
        if (success) {
          navigate("/login");
        } else {
          setErrors({ submit: "Signup failed. Email may already exist or check backend logs." });
          console.log("Signup failed, possible backend issue.");
        }
      } catch (err) {
        console.error("Signup error details:", err.message || err);
        setErrors({ submit: `Unexpected error: ${err.message || "Unknown error"}. Check console.` });
      } finally {
        setLoading(false);
      }
    }
  };

  const checkPasswordStrength = (pass) => {
    if (pass.length < 8) {
      setErrors((prev) => ({ ...prev, password: "Password must be at least 8 characters." }));
    } else {
      setErrors((prev) => ({ ...prev, password: "" }));
    }
  };

  const containerStyle = {
    minHeight: "calc(100vh - 140px)",
    paddingTop: "100px",
    background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(/images/bg.jpg) no-repeat center center/cover`,
    backgroundAttachment: "fixed",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    maxWidth: "1800px",
    margin: "0 auto",
    width: "100%",
  };

  const formStyle = {
    width: "500px",
    background: "rgba(190, 183, 183, 0.9)",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    animation: "fadeIn 0.5s ease-in-out",
  };

  const headingStyle = {
    fontSize: "2rem",
    marginBottom: "20px",
    color: "#d68a33",
  };

  const subHeadingStyle = {
    fontSize: "1.5rem",
    marginBottom: "20px",
  };

  const errorStyle = {
    display: "block",
    marginTop: "5px",
    fontSize: "0.9rem",
    color: "#dc3545",
  };

  const mediaQueryStyle = `
    @media (max-width: 768px) {
      .signup-form {
        width: 90%;
        padding: 20px;
        margin: 0 10px;
      }
      .signup-form h1 {
        font-size: 1.8rem;
      }
      .signup-form h2 {
        font-size: 1.3rem;
      }
    }
  `;

  const fadeInAnimation = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;

  return (
    <>
      <style>{`${mediaQueryStyle} ${fadeInAnimation}`}</style>
      <div style={containerStyle}>
        <h1 className="text-center font-weight-bold mb-4" style={headingStyle}>
          Welcome to Freelanz
        </h1>
        <div style={formStyle}>
          <h2 className="text-center" style={subHeadingStyle}>
            Signup
          </h2>
          <form id="signupForm" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              {errors.fullName && <span style={errorStyle}>{errors.fullName}</span>}
            </div>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              {errors.username && <span style={errorStyle}>{errors.username}</span>}
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {errors.email && <span style={errorStyle}>{errors.email}</span>}
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                id="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  checkPasswordStrength(e.target.value);
                }}
                required
              />
              {errors.password && <span style={errorStyle}>{errors.password}</span>}
            </div>
            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              {errors.confirmPassword && <span style={errorStyle}>{errors.confirmPassword}</span>}
            </div>
            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? "Signing up..." : "Signup"}
            </button>
            {errors.submit && <div style={errorStyle}>{errors.submit}</div>}
          </form>
          <div className="text-center mt-3">
            <p>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;