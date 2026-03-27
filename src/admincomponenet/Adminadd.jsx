import React, { useState } from "react";
import "../mycss/Signup.css";
 import { useNavigate } from "react-router-dom";
 import axios from "axios";
 import "../mycss/signup.css"
const Adminadd = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: ""
  });
   const navigate=useNavigate();
  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
 axios
      .post("http://127.0.0.1:8000/user",formData) // API
      .then((response) => {
          alert('data added succefully')
            navigate('/admin')
      })
      .catch((err) => {
        console.error("Error fetching data", err);
      });
  
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <div className="signup-left">
           <h2>Account created by Admin 🚀</h2>
          
          
          <img height={"340px"}
            src="https://cdn.pixabay.com/photo/2015/01/08/18/25/startup-593327_1280.jpg"
            alt="E-learning" 
          />
        </div>
     
    </div>
<div className="signup-right"><form className="signup-box" onSubmit={handleSubmit}>
       

       <div  className="input-group"> <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required /> </div>

     <div className="input-group">  <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required /> </div>

      <div className="input-group"> <input type="number" name="mobile" placeholder="Mobile Number" onChange={handleChange} required /> </div>

       <div className="input-group"> <input type="password" name="password" placeholder="Password" onChange={handleChange} required /> </div>

        <button type="submit" className="signup-btn" >Sign Up</button>

       
      </form></div>
     
    </div>
  );
};

export default Adminadd;
