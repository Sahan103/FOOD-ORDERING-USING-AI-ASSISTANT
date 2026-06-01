import React from 'react'
import './CSS/About.css'

const CareersPage = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>Join Our Team</h1>
        <p>Help us revolutionize food delivery with voice technology</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>Why Join EchoEats?</h2>
          <p>
            We're building the future of food delivery. Join a team of innovators and passionate individuals 
            working on cutting-edge voice recognition technology. We offer competitive salaries, flexible work 
            arrangements, and an amazing company culture.
          </p>
        </div>

        <div className="about-section">
          <h2>Open Positions</h2>
          <ul>
            <li><strong>Senior Full-Stack Developer</strong> - Build scalable backend systems</li>
            <li><strong>React Frontend Engineer</strong> - Create engaging user experiences</li>
            <li><strong>ML/AI Engineer</strong> - Improve voice recognition accuracy</li>
            <li><strong>DevOps Engineer</strong> - Manage cloud infrastructure</li>
            <li><strong>Sales Executive</strong> - Expand our market reach</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Benefits</h2>
          <ul>
            <li>Competitive Salary & Stock Options</li>
            <li>Health Insurance</li>
            <li>Remote Work Options</li>
            <li>Professional Development Budget</li>
            <li>Flexible Work Hours</li>
          </ul>
        </div>

        <div className="about-section">
          <p>Interested? Send your resume to <strong>careers@echoeats.com</strong></p>
        </div>
      </div>
    </div>
  )
}

export default CareersPage
