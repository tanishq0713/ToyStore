// CartContext.jsx
import React, { createContext, useEffect, useState } from 'react';
import axios from 'axios';

const CartContext = createContext();

export const CartContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const fetchCart = async () => {
  const toky = localStorage.getItem('token');
  if (!toky) return;

  try {
    const res = await axios.get('http://localhost:8080/api/cart', {
      headers: {
        Authorization: `Bearer ${toky}`, // ✅ FIXED
      },
    });

    setCartItems(res.data);
  } catch (error) {
    console.error('Error fetching cart', error);
  }
};

  const addToCart = async (toy) => {
     const toky = localStorage.getItem('token');
  if(!toky){
    return ;
  }
    try {
      await axios.post(
        'http://localhost:8080/api/cart',
        {
          toyId: toy.id,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${toky}`,
          },
        }
      );
      fetchCart();
    } catch (error) {
      console.error('Error adding to cart', error);
      alert('Error adding to cart');
    }
  };

  const removeFromCart = async (id) => {
     const toky = localStorage.getItem('token');
  if(!toky){
    return ;
  }
    try {
      await axios.delete(`http://localhost:8080/api/cart/${id}`, {
        headers: {
          Authorization: `Bearer ${toky}`,
        },
      });
      fetchCart();
    } catch (error) {
      console.error('Error removing item', error);
    }
  };

  const updateQuantity = async (id, quantity) => {
  const toky = localStorage.getItem('token');
  if (!toky) return;

  if (quantity <= 0) {
    removeFromCart(id);
    return;
  }

  try {
    await axios.put(
      `http://localhost:8080/api/cart/${id}`,
      { quantity },
      {
        headers: {
          Authorization: `Bearer ${toky}`, // ✅ FIXED
        },
      }
    );
    fetchCart();
  } catch (err) {
    console.log(err);
  }
};

  const clearCart = () => {
    setCartItems([]);
  };

  useEffect(() => {
     const toky = localStorage.getItem('token');
  if(!toky){
    return ;
  }
    fetchCart();
  }, []);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;