import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Navbar.css'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Blog', to: '/blog' },
]

// PawNest logo: a little house with a paw inside
export function LogoIcon({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M32 5.5c1.3 0 2.5.5 3.4 1.3l22.4 19.6c2.3 2 .9 5.6-2.1 5.6H53v22.5A4.5 4.5 0 0 1 48.5 59h-33A4.5 4.5 0 0 1 11 54.5V32H8.3c-3 0-4.4-3.6-2.1-5.6L28.6 6.8c.9-.8 2.1-1.3 3.4-1.3z"
        fill="#ff6a0d"
      />
      <g fill="#fff">
        <ellipse cx="23.5" cy="35" rx="3.4" ry="4.2" transform="rotate(-18 23.5 35)" />
        <ellipse cx="29" cy="29.5" rx="3.4" ry="4.4" />
        <ellipse cx="35.5" cy="29.5" rx="3.4" ry="4.4" />
        <ellipse cx="41" cy="35" rx="3.4" ry="4.2" transform="rotate(18 41 35)" />
        <path d="M32.3 37c-4.6 0-9 6.2-9 10 0 2.8 2.4 4.3 4.8 3.9 1.9-.3 2.5-1.5 4.2-1.5s2.3 1.2 4.2 1.5c2.4.4 4.8-1.1 4.8-3.9 0-3.8-4.4-10-9-10z" />
      </g>
    </svg>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { count, total, openCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <Link to="/" className="logo">
        <LogoIcon />
        <span>
          Paw<span className="logo-accent">Nest</span>
        </span>
      </Link>

      <nav className="nav-links">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="nav-actions">
        <button className="icon-btn" aria-label="Search products" onClick={() => navigate('/shop')}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0b3d10" strokeWidth="1.8">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" strokeLinecap="round" />
          </svg>
        </button>

        <button className="icon-btn" aria-label="Favourites" onClick={() => navigate('/shop')}>
          <span className="star-badge">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#ff6a0d">
              <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z" />
            </svg>
          </span>
        </button>

        <button className="cart-btn" onClick={openCart} aria-label={`Open bag, ${count} items`}>
          <span className="cart-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0b3d10" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 3h3l2.5 12h11L21 7H6.5" />
              <circle cx="9" cy="20" r="1.3" />
              <circle cx="17" cy="20" r="1.3" />
            </svg>
            {count > 0 && <span className="cart-count">{count}</span>}
          </span>
          <span className="cart-total">${total.toFixed(0)}</span>
        </button>

        <img className="avatar" src="/images/pet2-avatar.jpg" alt="Your profile" />
      </div>
    </header>
  )
}

export default Navbar
