import { useState, useContext, createContext,useEffect } from "react";

// 1. Create the Context
const CartContext = createContext();

// 2. Create Provider component
const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  useEffect(()=>{
    let existingCardItem= localStorage.getItem('cart')
    if(existingCardItem) setCart(JSON.parse(existingCardItem))
  },[])

  return (
    <CartContext.Provider value={{ cart, setCart }}>
      {children}
    </CartContext.Provider>
  );
};

// 3. Create custom hook
const useCart = () => useContext(CartContext);

export { useCart, CartProvider };
