import React from 'react'
import './CSS/About.css'

const OurStoryPage = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>Our Story</h1>
        <p>How EchoEats is revolutionizing food delivery</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>The Beginning</h2>
          <p>
            EchoEats was founded in 2023 with a simple mission: to make food delivery more accessible 
            and convenient for everyone. Our founder realized that many people struggle with food delivery 
            apps due to accessibility issues and wanted to create a solution.
          </p>
        </div>

        <div className="about-section">
          <h2>The Innovation</h2>
          <p>
            We developed advanced voice recognition technology that allows users to order food using voice commands. 
            Whether you're driving, cooking, or simply prefer hands-free interaction, EchoEats makes it easier 
            than ever to get your favorite meals delivered to your door.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Values</h2>
          <ul>
            <li><strong>Accessibility:</strong> Technology should work for everyone</li>
            <li><strong>Innovation:</strong> Constantly pushing boundaries</li>
            <li><strong>Quality:</strong> Partner with the best restaurants</li>
            <li><strong>Reliability:</strong> Fast and accurate deliveries</li>
            <li><strong>Community:</strong> Supporting local businesses</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Today</h2>
          <p>
            With over 50,000 users and 1,000+ restaurant partners, EchoEats continues to grow. 
            We're expanding to new cities and improving our technology every day.
          </p>
        </div>
      </div>
    </div>
  )
}

export default OurStoryPage
