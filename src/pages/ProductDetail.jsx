import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import products from '../data/products'
import { useCart } from '../context/CartContext'
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)

  const related = product
    ? products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
    : []

  return (
    <>
      <div className="hero-band">
        <div className="frame">
          <Navbar />

          {!product ? (
            <div className="detail-missing">
              <h1>Product not found</h1>
              <Link to="/shop" className="detail-add">Back to Shop</Link>
            </div>
          ) : (
            <div className="detail">
              <div className="detail-photo">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="detail-info">
                <Link to="/shop" className="detail-back">← Back to Shop</Link>
                <span className="detail-tag">{product.category}</span>
                <h1>{product.name}</h1>
                <p className="detail-price">${product.price.toFixed(2)}</p>
                <p className="detail-desc">{product.description}</p>

                <div className="detail-actions">
                  <div className="detail-qty">
                    <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">−</button>
                    <span>{qty}</span>
                    <button onClick={() => setQty((q) => q + 1)} aria-label="Increase">+</button>
                  </div>
                  <button className="detail-add" onClick={() => addToCart(product, qty)}>
                    Add to cart
                  </button>
                </div>

                <ul className="detail-perks">
                  <li>🚚 Free delivery on orders over $50</li>
                  <li>↩️ 30-day easy returns</li>
                  <li>⭐ Rated 4.6 by verified buyers</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="related">
          <h2>You may also like</h2>
          <div className="related-grid">
            {related.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="related-card">
                <img src={p.image} alt={p.name} loading="lazy" />
                <p className="related-name">{p.name}</p>
                <p className="related-price">${p.price.toFixed(2)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

export default ProductDetail
