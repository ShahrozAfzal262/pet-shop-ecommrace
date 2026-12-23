import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './CartDrawer.css'

function CartDrawer() {
  const { items, total, isOpen, closeCart, updateQty, removeFromCart } = useCart()

  // Close with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeCart()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeCart])

  return (
    <>
      <div className={isOpen ? 'drawer-overlay show' : 'drawer-overlay'} onClick={closeCart} />

      <aside className={isOpen ? 'drawer open' : 'drawer'} aria-hidden={!isOpen} aria-label="Shopping bag">
        <div className="drawer-head">
          <h2>Your Bag</h2>
          <button className="drawer-close" onClick={closeCart} aria-label="Close bag">✕</button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <p>Your bag is empty.</p>
            <Link to="/shop" className="drawer-btn" onClick={closeCart}>Go to Shop</Link>
          </div>
        ) : (
          <>
            <ul className="drawer-items">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="drawer-item">
                  <Link to={`/product/${product.id}`} onClick={closeCart}>
                    <img src={product.image} alt={product.name} />
                  </Link>
                  <div className="drawer-item-info">
                    <Link to={`/product/${product.id}`} onClick={closeCart} className="drawer-item-name">
                      {product.name}
                    </Link>
                    <p className="drawer-item-price">${product.price.toFixed(2)}</p>
                    <div className="qty">
                      <button onClick={() => updateQty(product.id, qty - 1)} aria-label="Decrease">−</button>
                      <span>{qty}</span>
                      <button onClick={() => updateQty(product.id, qty + 1)} aria-label="Increase">+</button>
                    </div>
                  </div>
                  <button className="drawer-remove" onClick={() => removeFromCart(product.id)}>Remove</button>
                </li>
              ))}
            </ul>

            <div className="drawer-foot">
              <div className="drawer-total">
                <span>Total</span>
                <strong>${total.toFixed(2)}</strong>
              </div>
              <Link to="/checkout" className="drawer-btn" onClick={closeCart}>
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

export default CartDrawer
