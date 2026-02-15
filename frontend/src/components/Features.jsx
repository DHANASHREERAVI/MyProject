import React from "react";
import { FaShieldAlt, FaClock, FaCheckCircle } from "react-icons/fa";
import "./Features.css";

function Features() {
  return (
    <div className="features-container">
      <div className="feature-card">
        <FaShieldAlt className="icon" />
        <h3>Secure</h3>
        <p>Your data and certificates are fully protected.</p>
      </div>
      <div className="feature-card">
        <FaClock className="icon" />
        <h3>Fast</h3>
        <p>Get verification results within seconds.</p>
      </div>
      <div className="feature-card">
        <FaCheckCircle className="icon" />
        <h3>Reliable</h3>
        <p>Our verification system is accurate and trusted.</p>
      </div>
    </div>
  );
}

export default Features;
