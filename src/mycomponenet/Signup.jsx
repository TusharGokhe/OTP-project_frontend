import React, { useState,useEffect } from "react";
import "../mycss/Signup.css";
import { Link } from "react-router-dom";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
const Signup = () => {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile:"",
  });

 const[users,setUsers]=useState();

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/user") // API
      .then((response) => {
        setUsers(response.data);
     
      })
      .catch((err) => {
        console.error("Error fetching data", err);
        
      });
  }, []);


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
     const isUser = users.find((u) => u.email === formData.email);

  if (isUser) {
    alert("Email already exists. Please use another email.");
  } else {
    alert("Signup successfully!");
    // Now do your API POST request here:
    axios.post("http://127.0.0.1:8000/user", formData)
      .then(() => {
        navigate('/login');
      })
      .catch((err) => console.error(err));
  }

  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <div className="signup-left">
          <h2>Join E-LearnPro Today 🚀</h2>
          <p>
            Create your free account and unlock 100+ professional software
            development courses designed by industry experts.
          </p>
          <img
            src="https://cdn.pixabay.com/photo/2015/01/08/18/25/startup-593327_1280.jpg"
            alt="E-learning" 
          />
        </div>

        <div className="signup-right">
          <h3>Create Account</h3>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
              />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Create a password"
              />
            </div>
            <div className="input-group">
              <label>Mobile</label>
              <input
                type="text"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                required
                placeholder="Enter mobile"
              />
            </div>

            <button type="submit" className="signup-btn">
              Sign Up
            </button>
          </form>

          <p className="login-link">
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
