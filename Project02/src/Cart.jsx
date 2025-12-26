import React, { useState, useEffect } from 'react';
import style from './Cart.module.css';

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const lastSearch = localStorage.getItem("lastSearch") || "";

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("cart")) || [];
      setCartItems(stored);
    } catch (e) {
      setCartItems([]);
    }
  }, []);

  return (
    <div className={style.cartPage}>
      <div className={style.history}>
        <p>Searched History: {lastSearch}</p>
      </div>

      <div className={style.cartContainer}>
        <h2>My Cart</h2>

        {cartItems.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          cartItems.map((item, index) => (
            <div key={index} className={style.cartCard}>
              <img src={item.img} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <p>₹ {item.price}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Cart;
