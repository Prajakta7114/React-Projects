import React, { useContext } from 'react';
import NavBar from './NavBar';
import style from './HomePage.module.css';
import OfferPage from './OfferPage';
import { HomeContext } from "./HomeContext";

function HomePage() {
  const { homeCategory } = useContext(HomeContext);
  
const getDisplayProducts = () => {
  console.log("discount vr click kel tr discount section show honar");
  return products.filter((item, index) => {
    if (homeCategory === "discounts") return true;          
    if (homeCategory === "topRated") return index < 9;      
    if (homeCategory === "sales") return index >= 7;        
    if (homeCategory === "newArrivals") return index >= 4;  
    return false;
  });
};

const addToCart = (item) => {
  const oldCart = JSON.parse(localStorage.getItem("cart")) || [];

  
  const exists = oldCart.find(p => p.id === item.id);
  if (exists) {
    alert("Product already in cart");
    return;
  }

  const updatedCart = [...oldCart, item];
  localStorage.setItem("cart", JSON.stringify(updatedCart));
  console.log("cart save");
  alert("Added to cart");
};

console.log("products");
  const products = [
    { id: 1, img: "/I6.PNG", name: 'Product ', price: 1200 },
    { id: 2, img: "/I5.PNG", name: 'Product ', price: 6000 },
    { id: 3, img: "/I8.PNG", name: 'Product', price: 5300 },
    { id: 4, img: "/I10.PNG", name: 'Product', price: 5890 },
    { id: 5, img: "/I4.PNG", name: 'Product', price: 4050 },
    { id: 6, img: "/I9.PNG", name: 'Product', price: 2050 },
    { id: 7, img: "/I6.PNG", name: 'Product', price: 8950 },
    { id: 8, img: "/I3.PNG", name: 'Product', price: 9050 },
    { id: 9, img: "/I2.PNG", name: 'Product', price: 4550 },
    { id: 10, img: "/I3.PNG", name: 'Product', price: 3150 },
    { id: 11, img: "/I.PNG", name: 'Product', price: 5350 },
    { id: 12, img: "/I7.PNG", name: 'Product', price: 9850 },
  ];


  

  

  
  return (
    <div className={style.mainContainer}>
      <NavBar />

      {homeCategory === "discounts" && (
  <div className={style.productGrid}>
    {products.map((item) => (
      <div key={item.id} className={style.card}>
        <img src={item.img} alt={item.name} />
        <h4>{item.name}</h4>
        <p>₹ {item.price}</p>
<button
  className={style.addToCartBtn}
  onClick={() => addToCart(item)}
>
  Add to Cart
</button>
      </div>
    ))}
  </div>
)}

{homeCategory ? (
  <div className={style.productGrid}>
    {getDisplayProducts().map((item) => (
      <div key={item.id} className={style.card}>
        <img src={item.img} alt={item.name} />
        <h4>{item.name}</h4>
        <p>₹ {item.price}</p>
<button
  className={style.addToCartBtn}
  onClick={() => addToCart(item)}
>
  Add to Cart
</button>
      </div>
    ))
    }
  </div>
) : (
  <div className={style.container}>
   <OfferPage />
  </div>
)}
    </div>
  );
}

export default HomePage;                 