import React, { useState } from 'react'
import style from './Trending.module.css';

function ShopNow() {

  const [showTapTrending, setShowTapTrending] = useState(false);

  console.log("ShopNow component loaded");
  const addToCart = (item) => {
  const oldCart = JSON.parse(localStorage.getItem("cart")) || [];

  const exists = oldCart.find(p => p.id === item.id);
  if (exists) {
    alert("Product already in cart");
    return;
  }

  const updatedCart = [...oldCart, item];
  localStorage.setItem("cart", JSON.stringify(updatedCart));

  console.log("Added to cart:", item);
  alert("Added to cart");
};


console.log("in trending data");
    const trending = [
    { id: 1, img: "/2q (4).jpg", name: 'Product ', price: 1200 },
    { id: 2, img: "/aa.jpg", name: 'Product ', price: 6000 },
    { id: 3, img: "/q23.png", name: 'Product', price: 5300 },
    { id: 4, img: "/q3.png", name: 'Product', price: 5890 },
    { id: 5, img: "/q1.png", name: 'Product', price: 4050 },
    { id: 6, img: "/q2.png", name: 'Product', price: 2050 },
    { id: 7, img: "/q4.png", name: 'Product', price: 8950 },
    { id: 8, img: "/q5.png", name: 'Product', price: 9050 },
    { id: 9, img: "/q6.png", name: 'Product', price: 4550 },
    { id: 10, img: "/q10.png", name: 'Product', price: 3150 },
    { id: 11, img: "/q11.png", name: 'Product', price: 5350 },
    { id: 12, img: "/q12.png", name: 'Product', price: 9850 },
   ];

      const tapTrending = [
    { id: 1, img: "/q23.png", name: 'Product ', price: 1200 },
    { id: 2, img: "/q22.png", name: 'Product ', price: 6000 },
    { id: 3, img: "/q21.png", name: 'Product', price: 5300 },
    { id: 4, img: "/q20.png", name: 'Product', price: 5890 },
    { id: 5, img: "/q18.png", name: 'Product', price: 4050 },
    { id: 6, img: "/q17.png", name: 'Product', price: 2050 },
    { id: 7, img: "/q16.png", name: 'Product', price: 8950 },
    { id: 8, img: "/q15.png", name: 'Product', price: 9050 },
    { id: 9, img: "/q13.png", name: 'Product', price: 4550 },
    { id: 10, img: "/q10.png", name: 'Product', price: 3150 },
    { id: 11, img: "/q4.png", name: 'Product', price: 5350 },
    { id: 12, img: "/q5.png", name: 'Product', price: 9850 },
    { id: 13, img: "/2q (4).jpg", name: 'Product ', price: 1200 },
    { id: 14, img: "/aa.jpg", name: 'Product ', price: 6000 },
    { id: 15, img: "/q23.png", name: 'Product', price: 5300 },
    { id: 16, img: "/q3.png", name: 'Product', price: 5890 },
    { id: 17, img: "/q1.png", name: 'Product', price: 4050 },
    { id: 18, img: "/q2.png", name: 'Product', price: 2050 },
    { id: 19, img: "/q4.png", name: 'Product', price: 8950 },
    { id: 20, img: "/q5.png", name: 'Product', price: 9050 },
    { id: 21, img: "/q6.png", name: 'Product', price: 4550 },
    { id: 22, img: "/q10.png", name: 'Product', price: 3150 },
    { id: 23, img: "/q11.png", name: 'Product', price: 5350 },
    { id: 24, img: "/q12.png", name: 'Product', price: 9850 },
  ];

  return (
    <div className={style.trendingComponent}>

      <div className={style.heading}>
        <h1>{showTapTrending ? "TRENDING PRODUCTS" : "SHOP NOW"}</h1>

        <h3>Categories</h3>
      </div>

           {!showTapTrending && (
        <div className={style.trendingScroll}>
          {trending.map((item) => (
            <div
              key={item.id}
              className={style.trendingCard}
              onClick={() => {
                console.log("Trending clicked");
                setShowTapTrending(true);
              }}
            >
              <img src={item.img} alt={item.name} />
              <p>{item.name}</p>
            </div>
          ))}
        </div>
      )}

     
      {showTapTrending && (
        <div className={style.productGrid}>
          {tapTrending.map((item) => (
            <div key={item.id} className={style.productCard}>
              <img src={item.img} alt="product" />
              <p>₹ {item.price}</p>
              <button onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default ShopNow;
