import React from 'react'
import './CSS/About.css'

const FAQPage = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>Frequently Asked Questions</h1>
        <p>Find answers to common questions about EchoEats</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h3>How do I place an order using voice?</h3>
          <p>
            Simply say "Hey EchoEats" or tap the microphone icon in the app, then tell us what you'd like to order. 
            Our AI will understand your request and show you options from nearby restaurants.
          </p>
        </div>

        <div className="about-section">
          <h3>What areas does EchoEats serve?</h3>
          <p>
            We currently operate in 15 major cities including San Francisco, New York, Los Angeles, and Chicago. 
            Check our website to see if we deliver to your area.
          </p>
        </div>

        <div className="about-section">
          <h3>How much does delivery cost?</h3>
          <p>
            Delivery fees vary by location and restaurant but typically range from $2.99 to $5.99. 
            Orders over $25 may qualify for free delivery. Premium members get free delivery on all orders.
          </p>
        </div>

        <div className="about-section">
          <h3>How long does delivery take?</h3>
          <p>
            Average delivery time is 30-45 minutes, depending on restaurant preparation time and delivery distance. 
            You'll get real-time tracking updates on your order.
          </p>
        </div>

        <div className="about-section">
          <h3>Do you offer meal plans or subscriptions?</h3>
          <p>
            Yes! Our Premium membership costs $9.99/month and includes free delivery, priority support, and exclusive deals.
          </p>
        </div>

        <div className="about-section">
          <h3>How is my personal information protected?</h3>
          <p>
            We use industry-standard encryption and security measures to protect your data. 
            We never share your information with third parties without your consent.
          </p>
        </div>

        <div className="about-section">
          <h3>What if I'm not satisfied with my order?</h3>
          <p>
            Contact our support team within 2 hours of delivery. We'll make it right with a refund or replacement order.
          </p>
        </div>

        <div className="about-section">
          <h3>Can I schedule orders in advance?</h3>
          <p>
            Yes! You can schedule orders up to 7 days in advance through the app. 
            Just specify the date and time you'd like your food delivered.
          </p>
        </div>
      </div>
    </div>
  )
}

export default FAQPage
