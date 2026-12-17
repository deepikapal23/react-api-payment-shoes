import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (shoe) => setCart(current => {
    const found = current.find(item => item.id === shoe.id);
    return found
      ? current.map(item => item.id === shoe.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { ...shoe, quantity: 1 }];
  });
  const increaseQuantity = (shoe) => addToCart(shoe);
  const decreaseQuantity = (id) => setCart(current => current
    .map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
    .filter(item => item.quantity > 0));
  const removeFromCart = (id) => setCart(current => current.filter(item => item.id !== id));
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = useMemo(() => ({ cart, addToCart, increaseQuantity, decreaseQuantity, removeFromCart, itemCount, cartTotal }), [cart, itemCount, cartTotal]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
