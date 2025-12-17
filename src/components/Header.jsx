import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("isAdmin") === "true";
//arrow function
  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header-inner">
        <div>
          <div className="logo-text">پیتزا خانواده محشر</div>
          <div className="logo-sub">طعمی از ایتالیا در قلب شهر شما</div>
        </div>
        <nav className="nav-links">
          {/* Adds "active" class to style the current page */}
          {/* isActive is true when The link’s route matches the current page */}
          <NavLink
            to="/"
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active" : "")
            }
          >
            خانه
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active" : "")
            }
          >
            درباره ما
          </NavLink>

          {/* Admin links only when already logged in */}
          {isAdmin && (
            <>
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  "nav-link" + (isActive ? " active" : "")
                }
              >
                مدیریت
              </NavLink>
              <button
                onClick={handleLogout}
                className="nav-link"
                style={{ background: "rgba(0,0,0,0.1)", border: "none" }}
              >
                خروج مدیر
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
