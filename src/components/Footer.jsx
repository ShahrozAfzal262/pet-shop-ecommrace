import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LogoIcon } from './Navbar'
import './Footer.css'

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'All products', to: '/shop' },
      { label: 'For dogs', to: '/shop' },
      { label: 'For cats', to: '/shop' },
    ],
  },
  {
    title: 'PawNest',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Blog', to: '/blog' },
      { label: 'Checkout', to: '/checkout' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Delivery', to: '/checkout' },
      { label: 'Returns', to: '/shop' },
      { label: 'Contact us', to: '/' },
    ],
  },
]

function Footer() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const subscribe = (e) => {
    e.preventDefault()
    if (/^\S+@\S+\.\S+$/.test(email)) {
      setJoined(true)
      setEmail('')
    }
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <LogoIcon size={42} />
              <span>
                Paw<span className="logo-accent">Nest</span>
              </span>
            </Link>
            <p>Everything your pets need for a happy, healthy home, delivered to your door.</p>

            <form className="newsletter" onSubmit={subscribe}>
              {joined ? (
                <p className="newsletter-done">🎉 You’re subscribed! Watch your inbox for pet tips and offers.</p>
              ) : (
                <>
                  <label htmlFor="newsletter-email">Get pet tips and offers</label>
                  <div className="newsletter-row">
                    <input
                      id="newsletter-email"
                      type="email"
                      placeholder="Your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <button type="submit">Subscribe</button>
                  </div>
                </>
              )}
            </form>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="footer-col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-perks">
          <span>🚚 Free delivery over $50</span>
          <span>↩️ 30-day easy returns</span>
          <span>⭐ 4.6 rating from pet parents</span>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} PawNest. All rights reserved.</p>
          <p>Made with love for pets 🐾</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
