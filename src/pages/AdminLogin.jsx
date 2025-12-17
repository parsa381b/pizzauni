import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const ADMIN_PASSWORD = "admin1234"; //Admin Password

  const handleSubmit = (e) => {
    e.preventDefault(); /*stops the page from reloading when form is submitted*/
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem("isAdmin", "true");
      navigate("/admin");
    } else {
      setError("رمز عبور اشتباه است.");
    }
  };

  return (
    <section className="hero-card" style={{ maxWidth: 480, margin: "0 auto" }}>
      <div>
        <h1 className="hero-title">ورود مدیر</h1>
        <p className="hero-subtitle">
          این بخش فقط برای استفاده مدیر رستوران است.
        </p>
        <form onSubmit={handleSubmit} className="admin-form">
          <label>
            رمز عبور مدیر:
            <input
              type="password"
              className="admin-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && (
            <div style={{ color: "#b02a37", fontSize: "0.85rem" }}>{error}</div>
          )}
          <button type="submit" className="admin-button-main">
            ورود
          </button>
        </form>
      </div>
    </section>
  );
}
