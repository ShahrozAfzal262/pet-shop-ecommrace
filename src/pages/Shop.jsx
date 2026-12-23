import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import products from '../data/products'
import { useCart } from '../context/CartContext'
import './Shop.css'

const filters = ['All', 'Dogs', 'Cats']

function Shop() {
  const [filter, setFilter] = useState('All')
  const { addToCart, count } = useCart()

  const shown = filter === 'All' ? products : products.filter((p) => p.category === filter)

  return (
    <>
      <PageHeader title="Shop" subtitle="Food, toys, beds and care products your pets will love." />

      <section className="shop">
        <div className="shop-bar">
          <div className="filters">
            {filters.map((f) => (
              <button
                key={f}
                className={f === filter ? 'filter active' : 'filter'}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <p className="cart-note">
            {count} item{count === 1 ? '' : 's'} in your bag
          </p>
        </div>

        <div className="product-grid">
          {shown.map((p) => (
            <article key={p.id} className="product">
              <Link to={`/product/${p.id}`} className="product-photo">
                <img src={p.image} alt={p.name} loading="lazy" />
                <span className="product-tag">{p.category}</span>
              </Link>
              <div className="product-info">
                <Link to={`/product/${p.id}`} className="product-name">
                  <h3>{p.name}</h3>
                </Link>
                <p className="price">${p.price.toFixed(2)}</p>
              </div>
              <button className="add-btn" onClick={() => addToCart(p)}>
                Add to cart
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default Shop
