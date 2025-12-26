import React from 'react'
import { useState } from 'react';
import style from './NavBar.module.css';
import NavItems from './NavItems';
import { useNavigate } from "react-router-dom";
import Login from './Login';
import cart from './Cart';





function NavBar() {
  const [searchText, setSearchText] = useState("");

  const [openProfile, setOpenProfile] = useState(false);

  const toggleProfile = () => {
    setOpenProfile(!openProfile);
        console.log("profile open");
  }

  const navigate = useNavigate();
const gotoLogin = () => {
  // console.log("Search saved:", searchText);
//  if (!searchText.trim()) {
    // alert("Please enter something to search");
    // return;
  // }

  localStorage.setItem("lastSearch", searchText);
  navigate("/login");
  console.log("Search saved:", searchText);
  console.log ("in Login");
};

const gotoCart = () => {
  navigate("/cart");
  console.log("in cart");
};

  return (
    <div className={style.mainContainer}>
      <div className={style.logo}>
        <img className={style.logoimg} src="\logo.jpg" alt="logo" />
      </div>
      <div className={style.searchBar}>
            <></>
        <img className={style.searchBarImg} src="\search.png" alt="search" />
        <input
  type="text"
  placeholder="Search products..."
  className={style.searchInput}
  value={searchText}
  onChange={(e) => setSearchText(e.target.value)}
/>


      </div>


      <NavItems/>



      <div className={style.cart} onClick={gotoCart}>
            <img className={style.cartImg} src="\cart.png" alt="cart" />
      </div>


      <div className={style.profileContainer} onClick={toggleProfile}>
        <h3>PROFILE</h3>
        <img className={style.profilepic} src="\profile.png" alt="profile" />
        {openProfile && (
        <div className={style.profileDropdown}>
          <div className={style.profileInfo}>
            <img
              className={style.profilePicLarge}
              src="\profile.png"
              alt="profile"
            />
            <h4>USER TESTING</h4>
            <p>xyz@gmail.com</p>
            <button className={style.profileButton} onClick={gotoLogin}>Login</button>
          </div>
          <ul className={style.profileLinks}>
            <li>Added Cart</li>
            <li>Payment</li>
            <li>Favorites</li>
          </ul>
        </div>
      )}

      </div>
    </div>
  )
}

export default NavBar;