import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../mycss/verify.css";

const Verify = () => {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
 const email = JSON.parse(localStorage.getItem("udata"))?.email;
 // login ke time store kiya tha.
  // ✅ Get email
  //   const savedEmail = JSON.parse(localStorage.getItem("email"));
  //   console.log(savedEmail); // Output: user ka email

  const handleVerify = (e) => {
    console.log("Email from localStorage:", email);
    console.log("Entered OTP:", otp);

    e.preventDefault();
    axios
      .post("http://127.0.0.1:8000/verify/", { email, otp })
      .then((res) => {
        alert("OTP verified successfully!");
       
        localStorage.setItem("isLoggedIn", "true");
        navigate("/userdashboard"); 
      })
      .catch((err) => {
        console.log("Error Response:", err.response?.data); // backend se error dekho
        alert("Invalid or expired OTP");
      });
    // 👈 backend error dekho
  };

  return (
    <div className="verify-wrapper" >
      <form onSubmit={handleVerify} className="verify-form" >
      <h2>Enter OTP</h2>
      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        required
      />
      <button type="submit">Verify OTP</button>
    </form>
    </div>
  );
};

export default Verify;