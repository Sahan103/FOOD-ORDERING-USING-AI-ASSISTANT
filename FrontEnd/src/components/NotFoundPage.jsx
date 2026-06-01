import React from 'react'
import { Link } from 'react-router-dom'

const NotFoundPage = () => (
  <div style={{ padding: '3rem', textAlign: 'center' }}>
    <h1>Page Not Found</h1>
    <p>The page you are looking for does not exist.</p>
    <Link to='/'>Return to Home</Link>
  </div>
)

export default NotFoundPage
