import React from 'react'
import './CSS/About.css'

const PressPage = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>Press & Media</h1>
        <p>Latest news and updates from EchoEats</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>Recent Press Releases</h2>
        </div>

        <div className="about-section">
          <h3>EchoEats Reaches 50,000 Users - April 2026</h3>
          <p>
            EchoEats, the voice-powered food delivery platform, has announced reaching 50,000 active users 
            across major cities. The company credits this growth to its innovative voice recognition technology 
            and exceptional customer service.
          </p>
        </div>

        <div className="about-section">
          <h3>Series A Funding Announcement - March 2026</h3>
          <p>
            EchoEats has secured $5 million in Series A funding to expand operations and invest in R&D. 
            The round was led by leading venture capital firms focused on foodtech innovation.
          </p>
        </div>

        <div className="about-section">
          <h3>Partnership with Major Restaurant Chain - February 2026</h3>
          <p>
            EchoEats announces a strategic partnership with a network of 200+ restaurants, making it easier 
            for customers to access their favorite meals through voice commands.
          </p>
        </div>

        <div className="about-section">
          <h2>Media Contact</h2>
          <p>
            For press inquiries, interviews, or media information, please contact:<br />
            <strong>Email:</strong> press@echoeats.com<br />
            <strong>Phone:</strong> 7869540912
          </p>
        </div>
      </div>
    </div>
  )
}

export default PressPage
