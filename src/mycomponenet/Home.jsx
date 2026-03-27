import React from "react";
import "../mycss/Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate=useNavigate();
  const signupnavigate=()=>{
    navigate("/Signup")
  }
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Master Software Skills Anytime, Anywhere</h1>
          <p>
            Learn coding, AI, web development, and more from industry experts.
            Join millions of learners and upskill today!
          </p>
          <button className="hero-btn" onClick={()=>signupnavigate()}>Start Learning</button>
        </div>
        <div className="hero-image">
          <img
            src="https://cdn.pixabay.com/photo/2017/08/06/22/01/code-2599208_1280.jpg"
            alt="Learning Online"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Our Platform?</h2>
        <div className="feature-cards">
          <div className="card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Expert"
            />
            <h3>Expert Mentors</h3>
            <p>Learn from professionals working in top tech companies.</p>
          </div>
          <div className="card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2910/2910768.png"
              alt="Courses"
            />
            <h3>100+ Software Courses</h3>
            <p>Choose from a wide range of programming and tech courses.</p>
          </div>
          <div className="card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4225/4225973.png"
              alt="Access"
            />
            <h3>Lifetime Access</h3>
            <p>Learn at your own pace with lifetime access to materials.</p>
          </div>
        </div>
      </section>

      {/* Courses Preview Section */}
      <section className="courses">
        <h2>Popular Software Courses</h2>
        <div className="course-grid">
          <div className="course-card">
            <img
              src="https://cdn.pixabay.com/photo/2017/01/31/13/14/html-2023314_1280.png"
              alt="Web Development"
            />
            <h3>Full Stack Web Development</h3>
            <p>HTML, CSS, JavaScript, React, Node.js</p>
          </div>
          <div className="course-card">
            <img
              src="https://cdn.pixabay.com/photo/2014/04/03/11/53/python-312837_1280.png"
              alt="Python"
            />
            <h3>Python for Beginners</h3>
            <p>Master Python fundamentals and automation.</p>
          </div>
          <div className="course-card">
            <img
              src="https://cdn.pixabay.com/photo/2020/06/19/12/05/artificial-intelligence-5310293_1280.jpg"
              alt="AI"
            />
            <h3>Artificial Intelligence & ML</h3>
            <p>Build intelligent systems and predictive models.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 E-LearnPro | Empowering Developers Worldwide 🌍</p>
      </footer>
    </div>
  );
};

export default Home;
