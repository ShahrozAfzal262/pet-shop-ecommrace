import { Link } from 'react-router-dom'
import './Hero.css'

function ArrowIcon({ rotate = 0, color = '#fff' }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-top">
        {/* Featured product */}
        <Link to="/product/1" className="product-card">
          <div className="product-img">
            <img src="/images/scratch-post.webp" alt="Cat scratching post" />
            <span className="round-btn product-arrow">
              <ArrowIcon rotate={-45} />
            </span>
          </div>
          <p className="product-name">Cat Scratching Post</p>
          <p className="product-price">$29.99</p>
        </Link>

        <h1 className="hero-title">
          Happy Pets,
          <br />
          Happy Home
        </h1>

        {/* Video reviews */}
        <a href="#" className="video-card">
          <div className="video-thumb">
            <img src="/images/pet1.avif" alt="Woman hugging her golden retriever" />
          </div>
          <span className="round-btn play-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"
              strokeLinejoin="round" aria-hidden="true">
              <path d="M7 4.5v15l12-7.5z" />
            </svg>
          </span>
          <p>See How Real Pets Enjoy Our Products</p>
        </a>
      </div>

      <div className="hero-bottom">
        <div className="panel panel-light">
          {/* Same photo twice: body behind the panel, paw on top of it */}
          <img className="pet pet-behind pet-left" src="/images/paws-dog.webp" alt="Brown dog resting its paw on the panel" />
          <img className="pet pet-front pet-left paw-only" src="/images/paws-dog.webp" alt="" aria-hidden="true" />
          <div className="stat">
            <div className="stat-row">
              <strong>98K+</strong>
              <div className="clients">
                <img src="/images/pet1.avif" alt="Happy client with her dog" />
                <span className="round-btn">+</span>
              </div>
            </div>
            <p>Pet Parents Who Shop with PawNest Every Month</p>
          </div>
        </div>

        <div className="panel panel-dark">
          <img className="pet pet-behind pet-center" src="/images/golden.webp" alt="Golden retriever" />
          <div className="cta">
            <h2>Quality Care for Every Paw</h2>
            <Link to="/shop" className="explore-btn">
              Shop the Collection
              <span>
                <ArrowIcon color="#ff6a0d" />
              </span>
            </Link>
          </div>
        </div>

        <div className="panel panel-light">
          <img className="pet pet-front pet-right" src="/images/cat.webp" alt="Cat" />
          <div className="stat">
            <div className="stat-row">
              <strong>4.6</strong>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="#ff6a0d" aria-hidden="true">
                <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z" />
              </svg>
            </div>
            <p>Average Rating from Verified Buyers Like You</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
