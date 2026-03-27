import React, { useState,useEffect} from "react";
import "../mycss/Login.css";
import { Link,useNavigate } from "react-router-dom";
import axios from  "axios";


const Login = () => {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const[users,setUsers]=useState([]);
   const navigate=useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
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

  const sendotp=()=>{
    axios.post('http://127.0.0.1:8000/sendotp/',{email:formData.email})
  }

  const handleLogin = (e) => {
    e.preventDefault();
     const isUser = users.find((u) => u.email === formData.email && u.password===formData.password);
  if(isUser){
         alert('login succefully')
         localStorage.setItem("udata",JSON.stringify(isUser));
         sendotp()
         alert("otp send")
         navigate('/verify')
  }
  else{
    alert('email or password wrong')
  }
  };


  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h2>Welcome Back 👋</h2>
          <p>Continue your learning journey</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <p className="login-footer">
          Don’t have an account?{" "}
          <Link to="/Signup" className="signup-link">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
