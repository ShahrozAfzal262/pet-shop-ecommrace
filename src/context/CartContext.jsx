import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  // items: [{ product, qty }]
  const [items, setItems] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  const addToCart = (product, qty = 1) => {
    setItems((list) => {
      const found = list.find((item) => item.product.id === product.id)
      if (found) {
        return list.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + qty } : item,
        )
      }
      return [...list, { product, qty }]
    })
    setIsOpen(true) // open the bag so the customer sees what was added
  }

  const updateQty = (id, qty) => {
    setItems((list) =>
      qty <= 0
        ? list.filter((item) => item.product.id !== id)
        : list.map((item) => (item.product.id === id ? { ...item, qty } : item)),
    )
  }

  const removeFromCart = (id) => setItems((list) => list.filter((item) => item.product.id !== id))

  const clearCart = () => setItems([])

  const count = items.reduce((sum, item) => sum + item.qty, 0)
  const total = items.reduce((sum, item) => sum + item.qty * item.product.price, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        total,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  return useContext(CartContext)
}
