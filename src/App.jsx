import React from "react";
import "./App.css";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

function App() {
  return (
    <div id="root">
      <h1 className="fadeIn" style={{ animationDelay: "0s" }}>Hi! I'm</h1>
      <h2 className="fadeIn" style={{ animationDelay: "0.3s" }}>Zayneb Rhimi</h2>
      <h3 className="fadeIn" style={{ animationDelay: "0.6s" }}>Embedded Systems Engineer</h3>
      <h3 className="fadeIn" style={{ animationDelay: "0.9s" }}>AI Passionate</h3>

      <h2 className="fadeIn" style={{ animationDelay: "1.2s" }}>MCU Programmer</h2>
      <h2 className="fadeIn" style={{ animationDelay: "1.5s" }}>Creative</h2>
      <h2 className="fadeIn" style={{ animationDelay: "1.8s" }}>Dreamer</h2>

      <button className="contactBtn">Me contacter</button>

      <div className="socials fadeIn" style={{ animationDelay: "2.2s" }}>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
        <a href="https://github.com/" target="_blank" rel="noreferrer"><FaGithub /></a>
        <a href="mailto:example@email.com"><FaEnvelope /></a>
      </div>
    </div>
  );
}

export default App;
{/* About Me Section */}
<section className="about fadeIn delay3">
  <h2>À propos de moi</h2>
  <div className="aboutContent">
    <div className="aboutText">
      <p>
        Final-year Embedded Systems Engineering student passionate about AI, automotive applications, and innovative embedded projects.
      </p>
      <p>
        Seeking a six-month final-year internship starting in February 2026.
      </p>
      <p>
        <strong>Email:</strong> rhimizaaineb@gmail.com<br />
        <strong>Location:</strong> Tunis, Tunisia
      </p>
    </div>
    <div className="aboutImage">
      <img src="/assets/your-photo.jpg" alt="Zayneb Rhimi" />
    </div>
  </div>
</section>
