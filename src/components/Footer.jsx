import React from "react";
import instaLogo from "../assets/instagram.png";
import mailLogo from "../assets/mail.png";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          {/* Shows current year dynamically with */}
          <div>© {new Date().getFullYear()} پیتزا خانواده محشر</div>
          <div style={{ fontSize: "0.85rem", opacity: 0.9 }}>
            همه قیمت‌ها به تومان (IRT) می‌باشد.
          </div>
        </div>
        {/* Icons */}
        <div
          className="footer-icons"
          style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
        >
          {/* E-Mail */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <img src={mailLogo} style={{ width: "20px" }} alt="Email" />
            <a
              href="mailto:info@fapno.ir"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              info@fapno.ir
            </a>
          </div>

          {/* Instagram */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <img src={instaLogo} style={{ width: "20px" }} alt="Instagram" />
            <a
              href="https://instagram.com/Pizza_Uni"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              instagram.com/Pizza_Uni
            </a>
          </div>

          {/* Address */}
          <div className="footer-address" style={{ marginTop: "0.5rem" }}>
            تهران، شهرک هما، خیابان آذری ، جنب دانشگاه آزاد تهران غرب، پیتزا
            خانواده محشر
          </div>
        </div>
      </div>
    </footer>
  );
}
