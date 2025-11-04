import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])

  const addToCart = (experience) => {
    const existingItem = cartItems.find(item => item.id === experience.id)
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === experience.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCartItems([...cartItems, { ...experience, quantity: 1 }])
    }
  }

  const removeFromCart = (experienceId) => {
    setCartItems(cartItems.filter(item => item.id !== experienceId))
  }

  const updateQuantity = (experienceId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(experienceId)
    } else {
      setCartItems(cartItems.map(item =>
        item.id === experienceId ? { ...item, quantity } : item
      ))
    }
  }

  const clearCart = () => {
    setCartItems([])
  }

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      total,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart debe usarse dentro de CartProvider')
  }
  return context
}