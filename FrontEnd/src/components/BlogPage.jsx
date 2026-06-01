import React from 'react'
import './CSS/About.css'

const BlogPage = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>EchoEats Blog</h1>
        <p>Tips, stories, and insights about voice-powered food delivery</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h3>How Voice Technology is Changing Food Delivery - April 15, 2026</h3>
          <p>
            Voice-powered ordering is revolutionizing how we think about food delivery. 
            From busy professionals to people with accessibility needs, voice commands make ordering easier than ever.
          </p>
        </div>

        <div className="about-section">
          <h3>Top 10 Foods to Order by Voice - April 10, 2026</h3>
          <p>
            Some foods are perfect for voice ordering. Learn which items are most popular 
            with our voice-first customers and why they work so well with voice commands.
          </p>
        </div>

        <div className="about-section">
          <h3>Customer Success Story: How EchoEats Changed My Routine - April 5, 2026</h3>
          <p>
            Meet Sarah, a busy mom of three who has been using EchoEats for ordering family dinners 
            while juggling work and kids. She shares how voice ordering has saved her time every week.
          </p>
        </div>

        <div className="about-section">
          <h3>Behind the Scenes: Our Voice Recognition Team - March 28, 2026</h3>
          <p>
            Meet the engineers and data scientists who make EchoEats' voice technology possible. 
            Learn about the machine learning models and training data that power our platform.
          </p>
        </div>

        <div className="about-section">
          <h3>Sustainability and Food Delivery - March 20, 2026</h3>
          <p>
            We're committed to reducing our environmental impact. Learn about our 
            eco-friendly delivery practices and carbon-neutral partnerships.
          </p>
        </div>
      </div>
    </div>
  )
}

export default BlogPage
