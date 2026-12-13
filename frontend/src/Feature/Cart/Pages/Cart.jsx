
import React, { useContext, useEffect, useState } from 'react';
import CartContext from '../../Cart/Context/CartContext'; // adjust path
import axios from 'axios';
import './../Pages/cart.css'

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, updateQuantity, clearCart } =
    useContext(CartContext);

  const [allToys, setAllToys] = useState([]);


  useEffect(() => {
    const fetchToys = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/toys');
        setAllToys(res.data);
      } catch (error) {
        console.error('Error fetching toys', error);
      }
    };
    fetchToys();
  }, []);


  const finalCart = cartItems.map((cartItem) => {
    const toy = allToys.find((t) => t.id === cartItem.toyId);
    return {
      ...cartItem,
      name: toy?.name || 'Unknown',
      price: toy?.price || 0,
      category: toy?.category || '',
      imageUrl: toy?.imageUrl || '/img/placeholder.jpg',
    };
  });

  const total = finalCart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (finalCart.length === 0) {
    return (
      <div className="container mt-5 text-center empty-cart">
        <h2>Your Cart is Empty</h2>
        <p>Start Shopping to add items</p>
        <a href="/" className="btn btn-primary">
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
   <div className="container  cart-page">
  <h2 className="mb-4 fw-bold cart-title">🛒 Your Cart</h2>

  <div className="row">
    
  
    <div className="col-lg-8">
      {finalCart.map((item) => (
        <div key={item.id} className="cart-item mb-3 p-3">
          
          <div className="row align-items-center">

          
            <div className="col-md-3 text-center">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="img-fluid"
                style={{ height: '100px', objectFit: 'cover' }}
              />
            </div>

          
            <div className="col-md-3">
              <h5>{item.name}</h5>
              <p>{item.category}</p>
              <small>₹{item.price}</small>
            </div>

           
            <div className="col-md-3 text-center">
              <div className="d-flex align-items-center justify-content-center">
                <button
                  className="qty-btn"
                  onClick={() =>
                    updateQuantity(item.id, item.quantity - 1)
                  }
                >
                  -
                </button>

                <span className="mx-3 fw-bold">{item.quantity}</span>

                <button
                  className="qty-btn"
                  onClick={() =>
                    updateQuantity(item.id, item.quantity + 1)
                  }
                >
                  +
                </button>
              </div>
            </div>

         
            <div className="col-md-2 text-center">
              <strong>₹{item.quantity * item.price}</strong>
            </div>

         
            <div className="col-md-1 text-center">
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                ✕
              </button>
            </div>

          </div>
        </div>
      ))}
    </div>

    <div className="col-lg-4">
      <div className="summary-card sticky-top p-4" style={{ top: "80px" }}>
        
        <h5 className="fw-bold">Order Summary</h5>
        <hr />

        <div className="d-flex justify-content-between mb-2">
          <span>Total Items</span>
          <span>
            {finalCart.reduce((sum, item) => sum + item.quantity, 0)}
          </span>
        </div>

        <div className="d-flex justify-content-between mb-3">
          <span>Subtotal</span>
          <span>₹{total}</span>
        </div>

        <hr />

        <div className="d-flex justify-content-between fs-5 fw-bold summary-total">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        <button className="checkout-btn w-100 mt-4">
          Proceed to Checkout
        </button>

        <button
          className="clear-btn w-100 mt-2"
          onClick={clearCart}
        >
          Clear Cart
        </button>

      </div>
    </div>

  </div>
</div>
  );
};

export default Cart; 