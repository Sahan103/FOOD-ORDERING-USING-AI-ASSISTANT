import React from 'react'
import './CSS/About.css'

const ContactPage = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>Get in Touch</h2>
          <p>Have questions or feedback? We're here to help!</p>
        </div>

        <div className="about-section">
          <h3>Contact Information</h3>
          <p>
            <strong>Email:</strong> support@echoeats.com<br />
            <strong>Phone:</strong> 9142984576<br />
            <strong>Address:</strong> 3rd block,BTM,banglore<br />
            <strong>Hours:</strong> Monday - Friday, 9 AM - 6 PM PST
          </p>
        </div>

        <div className="about-section">
          <h2>Support Channels</h2>
          <ul>
            <li><strong>Email Support:</strong> Typically responds within 24 hours</li>
            <li><strong>Phone Support:</strong> Call us for urgent issues</li>
            <li><strong>Live Chat:</strong> Available on our website</li>
            <li><strong>Social Media:</strong> Message us on GitHub or Instagram</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Send us a Message</h2>
          <p>
            You can also fill out the contact form on our website, and we'll get back to you as soon as possible.
          </p>
        </div>

        <div className="about-section">
          <h2>Social Media</h2>
          <p>
            Follow us on social media for updates, promotions, and exclusive offers!<br />
            GitHub | Instagram | LinkedIn
          </p>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
