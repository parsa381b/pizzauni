import React from "react";
import { Routes, Route, useLocation } from "react-router-dom"; // React Libraries
// import components
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import NotFound from "./pages/NotFound.jsx";

function AppShell() {
  const location = useLocation(); //Get the current page location

  
  const isAdminPage = location.pathname.startsWith("/admin"); // Return True when inside Admin Page

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <Routes> 
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />

          {/* 404 Not Found Page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!isAdminPage && <Footer />} {/* if the element is true --> render the component*/}
    </div>
  );
}

export default function App() {
  return <AppShell />;
}
