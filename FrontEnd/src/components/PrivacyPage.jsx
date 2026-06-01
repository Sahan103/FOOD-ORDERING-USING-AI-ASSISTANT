import React from 'react'
import './CSS/About.css'

const PrivacyPage = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>Privacy Policy</h1>
        <p>Last updated: April 2026</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>1. Introduction</h2>
          <p>
            EchoEats ("we," "us," "our," or "Company") is committed to protecting your privacy. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
            when you visit our website and use our services.
          </p>
        </div>

        <div className="about-section">
          <h2>2. Information We Collect</h2>
          <p>
            We may collect information about you in a variety of ways. The information we may collect on the site includes:
          </p>
          <ul>
            <li><strong>Personal Data:</strong> Name, email address, phone number, delivery address</li>
            <li><strong>Payment Information:</strong> Credit card numbers, billing address</li>
            <li><strong>Usage Data:</strong> Browser type, IP address, pages visited, time spent on pages</li>
            <li><strong>Voice Data:</strong> Audio recordings of voice commands (encrypted and securely stored)</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>3. Use of Your Information</h2>
          <p>
            Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. 
            Specifically, we may use information collected about you via the site to:
          </p>
          <ul>
            <li>Process your transactions and fulfill your orders</li>
            <li>Improve our services and develop new features</li>
            <li>Send you marketing communications (with your consent)</li>
            <li>Respond to your inquiries and customer support requests</li>
            <li>Prevent fraudulent transactions and other illegal activities</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>4. Disclosure of Your Information</h2>
          <p>
            We may share information we have collected about you in certain situations:
          </p>
          <ul>
            <li><strong>By Law or to Protect Rights:</strong> If required by law or to protect our rights</li>
            <li><strong>Third-Party Service Providers:</strong> Payment processors, delivery partners, analytics providers</li>
            <li><strong>Business Transfers:</strong> If EchoEats is involved in a merger or acquisition</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>5. Security of Your Information</h2>
          <p>
            We use administrative, technical, and physical security measures to protect your personal information. 
            However, no method of transmission over the Internet or electronic storage is 100% secure.
          </p>
        </div>

        <div className="about-section">
          <h2>6. Contact Us</h2>
          <p>
            If you have questions or comments about this Privacy Policy, please contact us at:<br />
            <strong>Email:</strong> privacy@echoeats.com<br />
            <strong>Phone:</strong> +1 (555) 123-4567
          </p>
        </div>

        <div className="about-section">
          <h2>7. Changes to This Privacy Policy</h2>
          <p>
            We may update this privacy policy from time to time to reflect changes in our practices 
            or for other operational, legal, or regulatory reasons. We encourage you to review this policy regularly.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPage
