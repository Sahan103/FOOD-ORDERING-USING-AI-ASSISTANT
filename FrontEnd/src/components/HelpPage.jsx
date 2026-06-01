import React from 'react'
import './CSS/About.css'

const HelpPage = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>Help Center</h1>
        <p>We're here to help you get the most out of EchoEats</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>Getting Started</h2>
          <p>
            New to EchoEats? Check out our quick start guide to learn how to place your first order 
            using voice commands. It's easier than you think!
          </p>
        </div>

        <div className="about-section">
          <h2>Account & Profile</h2>
          <ul>
            <li>How to create an account</li>
            <li>How to update your profile information</li>
            <li>How to manage delivery addresses</li>
            <li>How to update payment methods</li>
            <li>How to reset your password</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Placing Orders</h2>
          <ul>
            <li>How to use voice commands to order</li>
            <li>How to browse restaurants and menus</li>
            <li>How to customize your order</li>
            <li>How to apply discount codes</li>
            <li>How to schedule orders in advance</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Orders & Delivery</h2>
          <ul>
            <li>How to track your order in real-time</li>
            <li>How to contact your delivery driver</li>
            <li>What to do if your order is late</li>
            <li>How to handle missing items</li>
            <li>Return and refund policy</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Premium Membership</h2>
          <ul>
            <li>What's included in Premium membership</li>
            <li>How to upgrade to Premium</li>
            <li>How to cancel Premium membership</li>
            <li>Premium member benefits and rewards</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Troubleshooting</h2>
          <ul>
            <li>Voice commands not working?</li>
            <li>App crashes or freezes</li>
            <li>Delivery area not available</li>
            <li>Payment issues</li>
            <li>Connection problems</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Contact Support</h2>
          <p>
            Can't find what you're looking for? Our support team is ready to help!<br />
            <strong>Email:</strong> support@echoeats.com<br />
            <strong>Phone:</strong> 929785598<br />
            <strong>Live Chat:</strong> Available Monday-Friday, 9 AM - 6 PM PST
          </p>
        </div>
      </div>
    </div>
  )
}

export default HelpPage
