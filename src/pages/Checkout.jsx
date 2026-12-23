import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { useCart } from '../context/CartContext'
import './Checkout.css'

const FREE_DELIVERY_FROM = 50

const deliveryOptions = [
  { id: 'standard', label: 'Standard delivery', note: '3–5 working days', price: 4.99 },
  { id: 'express', label: 'Express delivery', note: 'Next working day', price: 9.99 },
]

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postcode: '',
  notes: '',
}

function Checkout() {
  const { items, total, updateQty, removeFromCart, clearCart } = useCart()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [delivery, setDelivery] = useState('standard')
  const [payment, setPayment] = useState('cod')
  const [order, setOrder] = useState(null)

  const option = deliveryOptions.find((d) => d.id === delivery)
  // Standard delivery is free over the limit; express always costs extra
  const deliveryCost = delivery === 'standard' && total >= FREE_DELIVERY_FROM ? 0 : option.price
  const grandTotal = total + deliveryCost

  const setField = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (!form.name.trim()) er.name = 'Please enter your full name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Please enter a valid email'
    if (form.phone.replace(/\D/g, '').length < 7) er.phone = 'Please enter a valid phone number'
    if (!form.address.trim()) er.address = 'Please enter your address'
    if (!form.city.trim()) er.city = 'Please enter your city'
    if (!form.postcode.trim()) er.postcode = 'Please enter your postcode'
    return er
  }

  const placeOrder = (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length > 0) {
      document.querySelector(`[name="${Object.keys(er)[0]}"]`)?.focus()
      return
    }
    setOrder({
      number: 'PN' + Math.floor(100000 + Math.random() * 900000),
      name: form.name.trim(),
      email: form.email.trim(),
      total: grandTotal,
      count: items.reduce((n, i) => n + i.qty, 0),
    })
    clearCart()
    window.scrollTo(0, 0)
  }

  // ---------- Order placed ----------
  if (order) {
    return (
      <>
        <PageHeader title="Thank you!" subtitle="Your order has been placed." />
        <section className="checkout">
          <div className="success">
            <div className="success-icon">✓</div>
            <h2>Order {order.number} confirmed</h2>
            <p>
              Thanks, {order.name.split(' ')[0]}! We’ve received your order of {order.count} item
              {order.count === 1 ? '' : 's'} (${order.total.toFixed(2)}). A confirmation will be sent to{' '}
              <strong>{order.email}</strong>.
            </p>
            <Link to="/shop" className="place-btn">Continue shopping</Link>
          </div>
        </section>
      </>
    )
  }

  // ---------- Empty bag ----------
  if (items.length === 0) {
    return (
      <>
        <PageHeader title="Checkout" />
        <section className="checkout">
          <div className="success">
            <h2>Your bag is empty</h2>
            <p>Add a few treats for your pet before checking out.</p>
            <Link to="/shop" className="place-btn">Go to Shop</Link>
          </div>
        </section>
      </>
    )
  }

  const field = (name, label, props = {}) => (
    <label className={errors[name] ? 'field has-error' : 'field'}>
      <span>{label}</span>
      <input name={name} value={form[name]} onChange={setField} {...props} />
      {errors[name] && <small>{errors[name]}</small>}
    </label>
  )

  // ---------- Checkout form ----------
  return (
    <>
      <PageHeader title="Checkout" subtitle="Almost there! Fill in your details to place your order." />

      <form className="checkout" onSubmit={placeOrder} noValidate>
        <div className="checkout-grid">
          <div className="checkout-main">
            <fieldset className="box">
              <legend>1. Contact details</legend>
              {field('name', 'Full name', { autoComplete: 'name' })}
              <div className="row">
                {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
                {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel' })}
              </div>
            </fieldset>

            <fieldset className="box">
              <legend>2. Delivery address</legend>
              {field('address', 'Street address', { autoComplete: 'street-address' })}
              <div className="row">
                {field('city', 'City', { autoComplete: 'address-level2' })}
                {field('postcode', 'Postcode', { autoComplete: 'postal-code' })}
              </div>
              <label className="field">
                <span>Delivery notes (optional)</span>
                <textarea name="notes" rows="3" value={form.notes} onChange={setField} placeholder="e.g. Leave at the front door" />
              </label>
            </fieldset>

            <fieldset className="box">
              <legend>3. Delivery method</legend>
              {deliveryOptions.map((d) => {
                const free = d.id === 'standard' && total >= FREE_DELIVERY_FROM
                return (
                  <label key={d.id} className={delivery === d.id ? 'choice selected' : 'choice'}>
                    <input type="radio" name="delivery" checked={delivery === d.id} onChange={() => setDelivery(d.id)} />
                    <span className="choice-text">
                      <strong>{d.label}</strong>
                      <small>{d.note}</small>
                    </span>
                    <span className="choice-price">{free ? 'Free' : `$${d.price.toFixed(2)}`}</span>
                  </label>
                )
              })}
            </fieldset>

            <fieldset className="box">
              <legend>4. Payment</legend>
              <label className={payment === 'cod' ? 'choice selected' : 'choice'}>
                <input type="radio" name="payment" checked={payment === 'cod'} onChange={() => setPayment('cod')} />
                <span className="choice-text">
                  <strong>Cash on delivery</strong>
                  <small>Pay when your order arrives</small>
                </span>
              </label>
              <label className={payment === 'card' ? 'choice selected' : 'choice'}>
                <input type="radio" name="payment" checked={payment === 'card'} onChange={() => setPayment('card')} />
                <span className="choice-text">
                  <strong>Card on delivery</strong>
                  <small>Pay by card when the courier arrives</small>
                </span>
              </label>
            </fieldset>
          </div>

          <aside className="box summary">
            <h3>Order summary</h3>
            <ul className="summary-items">
              {items.map(({ product, qty }) => (
                <li key={product.id}>
                  <img src={product.image} alt="" />
                  <div>
                    <p className="summary-name">{product.name}</p>
                    <div className="summary-qty">
                      <button type="button" onClick={() => updateQty(product.id, qty - 1)} aria-label="Decrease">−</button>
                      <span>{qty}</span>
                      <button type="button" onClick={() => updateQty(product.id, qty + 1)} aria-label="Increase">+</button>
                      <button type="button" className="summary-remove" onClick={() => removeFromCart(product.id)}>Remove</button>
                    </div>
                  </div>
                  <p className="summary-price">${(product.price * qty).toFixed(2)}</p>
                </li>
              ))}
            </ul>

            <div className="summary-line">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Delivery</span>
              <span>{deliveryCost === 0 ? 'Free' : `$${deliveryCost.toFixed(2)}`}</span>
            </div>
            {delivery === 'standard' && total < FREE_DELIVERY_FROM && (
              <p className="summary-hint">
                Add ${(FREE_DELIVERY_FROM - total).toFixed(2)} more for free standard delivery.
              </p>
            )}
            <div className="summary-line summary-total">
              <span>Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>

            <button type="submit" className="place-btn">Place order</button>
          </aside>
        </div>
      </form>
    </>
  )
}

export default Checkout
