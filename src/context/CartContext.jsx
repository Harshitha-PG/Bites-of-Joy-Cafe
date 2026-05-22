import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);

  // =========================
  // ADD TO CART
  // =========================
  const addToCart = (item) => {

    const existingItem = cart.find(
      (cartItem) => cartItem.id === item.id
    );

    // IF ITEM ALREADY EXISTS
    if (existingItem) {

      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: cartItem.quantity + 1,
              }
            : cartItem
        )
      );

    }

    // NEW ITEM
    else {

      setCart([
        ...cart,
        {
          ...item,
          quantity: 1,
        },
      ]);

    }

  };

  // =========================
  // REMOVE FROM CART
  // =========================
  const removeFromCart = (id) => {

    const existingItem = cart.find(
      (item) => item.id === id
    );

    // REMOVE COMPLETELY IF ONLY 1 LEFT
    if (existingItem.quantity === 1) {

      setCart(
        cart.filter((item) => item.id !== id)
      );

    }

    // DECREASE QUANTITY
    else {

      setCart(
        cart.map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
      );

    }

  };

  // =========================
  // CLEAR CART
  // =========================
  const clearCart = () => {
    setCart([]);
  };

  // =========================
  // TOTAL CALCULATION
  // =========================
  const total = cart.reduce(
    (accumulator, item) =>
      accumulator + item.price * item.quantity,
    0
  );

  return (

    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        total,
      }}
    >

      {children}

    </CartContext.Provider>

  );

};

// CUSTOM HOOK
export const useCart = () => useContext(CartContext);