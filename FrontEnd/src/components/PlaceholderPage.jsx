import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const pageTitles = {
  '/careers': 'Careers',
  '/press': 'Press',
  '/blog': 'Blog',
  '/contact': 'Contact Us',
  '/faq': 'FAQ',
  '/terms': 'Terms of Service',
  '/privacy': 'Privacy Policy',
  '/help': 'Help Center',
}

const PlaceholderPage = () => {
  const { pathname } = useLocation()
  const title = pageTitles[pathname] || 'Page Coming Soon'

  return (
    <div style={{ padding: '3rem', textAlign: 'center' }}>
      <h1>{title}</h1>
      <p>
        This page is not available yet. Please use the navigation menu or return to the home page.
      </p>
      <Link to='/'>Back to Home</Link>
    </div>
  )
}

export default PlaceholderPage
