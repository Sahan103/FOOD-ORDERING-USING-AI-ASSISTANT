import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './CSS/Footer.css'

const Footer = () => {
  const navigate = useNavigate()

  const handleHomeClick = () => {
    navigate('/')
    setTimeout(() => window.scrollTo(0, 0), 0)
  }

  const handleMenuClick = () => {
    navigate('/menu')
    setTimeout(() => {
      const itemsSection = document.getElementById('items')
      if (itemsSection) {
        itemsSection.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }

  return (
    <div className='outerFooter'>
        <div className='Footer'>
            <div className='FooterContent'>
                <div className='FooterSection'>
                    <h3>About EchoEats</h3>
                    <ul>
                        <li><Link to="/about">Our Story</Link></li>
                        <li><Link to="/careers">Careers</Link></li>
                        <li><Link to="/press">Press</Link></li>
                        <li><Link to="/blog">Blog</Link></li>
                    </ul>
                </div>
                
                <div className='FooterSection'>
                    <h3>Quick Links</h3>
                    <ul>
                        <li><button onClick={handleHomeClick} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0, font: 'inherit'}}>Home</button></li>
                        <li><button onClick={handleMenuClick} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0, font: 'inherit'}}>Menu</button></li>
                        <li><Link to="/login">Login/SignUp</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </div>
                
                <div className='FooterSection'>
                    <h3>Support</h3>
                    <ul>
                        <li><Link to="/faq">FAQ</Link></li>
                        <li><Link to="/terms">Terms of Service</Link></li>
                        <li><Link to="/privacy">Privacy Policy</Link></li>
                        <li><Link to="/help">Help Center</Link></li>
                    </ul>
                </div>
                
                <div className='FooterSection'>
                    <h3>Follow Us</h3>
                    <div className='SocialIcons'>
                        <a href="https://github.com/Sahan103" target="_blank" rel="noopener noreferrer">GH</a>
                        <a href="https://www.instagram.com/sahanrai_3/?__pwa=1" target="_blank" rel="noopener noreferrer">IG</a>
                        <a href="https:www.linkedin.com/in/sahanrai
                        " target="_blank" rel="noopener noreferrer">LI</a>
                    </div>
                </div>
            </div>
            
            <div className='FooterBottom'>
                <p>&copy; 2026 EchoEats. All rights reserved. | Designed with ❤️ for food lovers</p>
            </div>
        </div>
    </div>
  )
}

export default Footer