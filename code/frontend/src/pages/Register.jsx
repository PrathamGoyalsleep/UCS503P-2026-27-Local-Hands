import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import { ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import "./Login.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (!formData.role) {
      setError("Please select an account type.");
      return;
    }

    try {
      setLoading(true);

      await registerUser(formData);

      setSuccess("Account created successfully. You can now login.");

      setFormData({
        name: "",
        email: "",
        password: "",
        role: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-split-page">
      <div className="login-left-section" style={{ backgroundImage: "url(/images/login-hero.jpg)", backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}>
        <div
          className="login-hero-overlay"
          style={{
            background: "linear-gradient(135deg, rgba(10, 17, 40, 0.88) 0%, rgba(15, 23, 42, 0.74) 100%)",
            color: "#FFFFFF",
            padding: "2.5rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
          }}
        >
          <Link to="/" className="login-brand-row" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.65rem" }}>
            <span className="login-brand-icon" style={{ color: "#FFFFFF" }}>S</span>
            <span className="login-brand-text" style={{ color: "#FFFFFF", fontWeight: 800, fontSize: "1.15rem" }}>ServeConnect</span>
          </Link>
          <div className="login-hero-content" style={{ color: "#FFFFFF", maxWidth: "460px" }}>
            <span
              className="login-hero-pill"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 12px",
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.14)",
                border: "1px solid rgba(255, 255, 255, 0.24)",
                color: "#E2E8F0",
                fontSize: "0.78rem",
                fontWeight: 700,
                marginBottom: "1rem",
              }}
            >
              <ShieldCheck size={14} color="#93C5FD" /> Verified Home Services
            </span>
            <h1 className="login-hero-title" style={{ color: "#FFFFFF", fontSize: "clamp(1.9rem, 2.8vw, 2.5rem)", fontWeight: 800, lineHeight: 1.15, margin: "0 0 0.85rem" }}>
              Join ServeConnect in seconds.
            </h1>
            <p className="login-hero-subtitle" style={{ color: "rgba(255, 255, 255, 0.84)", fontSize: "0.95rem", lineHeight: 1.6, margin: "0 0 1.5rem" }}>
              Book background-verified technicians for plumbing, electrical, cleaning, and repairs—or register as a skilled partner.
            </p>
            <div className="login-trust-list" style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              <div className="login-trust-item" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 14px", borderRadius: "10px", background: "rgba(255, 255, 255, 0.1)", border: "1px solid rgba(255, 255, 255, 0.18)", color: "#FFFFFF", fontSize: "0.88rem", fontWeight: 600 }}>
                <CheckCircle2 size={16} color="#60A5FA" /> Transparent hourly rates
              </div>
              <div className="login-trust-item" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 14px", borderRadius: "10px", background: "rgba(255, 255, 255, 0.1)", border: "1px solid rgba(255, 255, 255, 0.18)", color: "#FFFFFF", fontSize: "0.88rem", fontWeight: 600 }}>
                <CheckCircle2 size={16} color="#60A5FA" /> Real-time booking &amp; chat
              </div>
              <div className="login-trust-item" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 14px", borderRadius: "10px", background: "rgba(255, 255, 255, 0.1)", border: "1px solid rgba(255, 255, 255, 0.18)", color: "#FFFFFF", fontSize: "0.88rem", fontWeight: 600 }}>
                <CheckCircle2 size={16} color="#60A5FA" /> Secure online checkout
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="login-right-section">
        <div className="login-card-container">
          <div className="login-header-group">
            <span className="login-header-badge">Create Account</span>
            <h2 className="login-title">Create your account</h2>
            <p className="login-subtitle">Join ServeConnect and get started.</p>
          </div>

          {error && <div className="form-error">{error}</div>}
          {success && <div className="form-success">{success}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                className="login-input-field"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="register-email">Email address</label>
              <input
                id="register-email"
                name="email"
                type="email"
                className="login-input-field"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                name="password"
                type="password"
                className="login-input-field"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">Account type</label>
              <select
                id="role"
                name="role"
                className="login-input-field"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Select account type
                </option>
                <option value="customer">Customer</option>
                <option value="worker">Worker</option>
              </select>
            </div>

            <button
              type="submit"
              className="login-submit-button"
              disabled={loading}
              style={{ width: "100%", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
            >
              <span>{loading ? "Creating account..." : "Create Account"}</span>
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="login-footer-text" style={{ marginTop: "1.25rem", textAlign: "center" }}>
            Already have an account?{" "}
            <Link to="/login" className="login-link-highlight">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;