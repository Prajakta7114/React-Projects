import { useState } from 'react';
import React from 'react'
import style from './NavItem.module.css';
import { useContext } from "react";
import { HomeContext } from "./HomeContext";


function NavItems() {
    const { setHomeCategory } = useContext(HomeContext);

    const [openMenu, setOpenMenu] = useState(null);

    const [activeMenu, setActiveMenu] = useState(null);
    console.log("in nav items");

  const toggleMenu = (menuName) => {
  setOpenMenu(openMenu === menuName ? null : menuName);
  setActiveMenu(menuName);
      console.log("data");

};

  return (
    <div className={style.container}>
        <div className={style.navItem} onClick={() => toggleMenu("HOME")}>
          <h4 style={{ color: activeMenu === "HOME" ? "rgb(243, 152, 40)" : "black" }} >HOME</h4>
          <img className={style.droupDown} src="\down-arrow.png" alt="dropdown arrow" />
          {openMenu === "HOME" && (
                    <ul className={style.dropdown}>
                      <li onClick={() => setHomeCategory("discounts")}>Discounts</li>
                      <li onClick={() => setHomeCategory("topRated")}>Top Rated</li>
                      <li onClick={() => setHomeCategory("sales")}>Sales</li>
                      <li onClick={() => setHomeCategory("newArrivals")}>New Arrivals</li>
          
                      <li>Trending</li>
                      <li>Best Sellers</li>
                      <li>Featured Products</li>
                      <li>Limited Offers</li>
                      <li>Clearance</li>
                      <li>Bundles & Deals</li>
                    </ul>
                  )}
        </div>

        <div className={style.navItem} onClick={() => toggleMenu("FASHION")}>
          <h4 style={{ color: activeMenu === "FASHION" ? "rgb(243, 152, 40)" : "black" }} >FASHION</h4>
          <img className={style.droupDown} src="\down-arrow.png" alt="dropdown arrow" />
          {openMenu === "FASHION" && (
                    <ul className={style.dropdown}>
                      <li>Men’s Clothing</li>
                      <li>Women’s Clothing</li>
                      <li>Kids’ Clothing</li>
                      <li>Shoes</li>
                      <li>Bags & Wallets</li>
                      <li>Watches</li>
                      <li>Sunglasses</li>
                      <li>Jewelry</li>
                      <li>Accessories</li>
                      <li>Sportswear</li>
                    </ul>
                  )}
        </div>

        <div className={style.navItem} onClick={() => toggleMenu("ELECTRONICS")}>
          <h4 style={{ color: activeMenu === "ELECTRONICS" ? "rgb(243, 152, 40)" : "black" }} >ELECTRONICS</h4>
          <img className={style.droupDown} src="\down-arrow.png" alt="dropdown arrow" />
           {openMenu === "ELECTRONICS" && (
                    <ul className={style.dropdown}>
                      <li>Mobiles</li>
                      <li>Laptops</li>
                      <li>Tablets</li>
                      <li>Headphones</li>
                      <li>Smartwatches</li>
                      <li>Televisions</li>
                      <li>Cameras</li>
                      <li>Speakers</li>
                      <li>Gaming Consoles</li>
                      <li>Home Appliances</li>
                    </ul>
                  )}
        </div>

        <div className={style.navItem} onClick={() => toggleMenu("GROCERY")}>
          <h4 style={{ color: activeMenu === "GROCERY" ? "rgb(243, 152, 40)" : "black" }} >GROCERY</h4>
          <img className={style.droupDown} src="\down-arrow.png" alt="dropdown arrow" />
          {openMenu === "GROCERY" && (
                    <ul className={style.dropdown}>
                      <li>Vegetables</li>
                      <li>Fruits</li>
                      <li>Dairy Products</li>
                      <li>Beverages</li>
                      <li>Snacks</li>
                      <li>Cereals & Grains</li>
                      <li>Spices</li>
                      <li>Frozen Foods</li>
                      <li>Baking Essentials</li>
                      <li>Oils & Condiments</li>
                    </ul>
                  )}
        </div>

        <div className={style.navItem} onClick={() => toggleMenu("VEHICLES")}>
          <h4 style={{ color: activeMenu === "VEHICLES" ? "rgb(243, 152, 40)" : "black" }} >VEHICLES</h4>
          <img className={style.droupDown} src="\down-arrow.png" alt="dropdown arrow" />
           {openMenu === "VEHICLES" && (
                    <ul className={style.dropdown}>
                      <li>Cars</li>
                      <li>Bikes</li>
                      <li>Scooters</li>
                      <li>Electric Vehicles</li>
                      <li>Trucks</li>
                      <li>Bicycles</li>
                      <li>Auto Accessories</li>
                      <li>Helmets & Gear</li>
                      <li>Spare Parts</li>
                      <li>Vehicle Care Products</li>
                    </ul>
           )}
        </div>
    </div>
  );
}

export default NavItems;                