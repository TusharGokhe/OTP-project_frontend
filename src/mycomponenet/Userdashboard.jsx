import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "../mycss/userdashboard.css";

const Userdashboard = () => {
  const navigate = useNavigate();
  const udata = JSON.parse(localStorage.getItem("udata"));

  const logout = () => {
    localStorage.removeItem("udata");
    alert("Logout successful!");
    navigate("/");
  };

  if (!udata) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-card">
          <h2>You are logged out!</h2>
          <button className="login-btn">
            <Link to="/login">Login Again</Link>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">

        <div className="profile-header">
          <div className="avatar">{udata.name[0]}</div>
          <h2>{udata.name}</h2>
          <p className="email">{udata.email}</p>
        </div>

        <div className="info-box">
          <div className="info-item">
            <span className="label">Full Name</span>
            <span className="value">{udata.name}</span>
          </div>

          <div className="info-item">
            <span className="label">Email</span>
            <span className="value">{udata.email}</span>
          </div>

          <div className="info-item">
            <span className="label">Mobile</span>
            <span className="value">{udata.mobile}</span>
          </div>
        </div>

        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Userdashboard;
