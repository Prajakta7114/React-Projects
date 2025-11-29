import React from "react";
import style from "./NavSection.module.css";

function NavSection() {
  return (
    <div className={style.container}>
      <div className={style.navContainer}>
        <ul className={style.navItem}>
          <img src="public\GREENMIND.png" alt="company-logo" />
          <li className={style.home}>Home</li>
          <li className={style.product}>Products</li>
          <li className={style.product}>Contacts</li>
        </ul>
        <ul className={style.navItem}>
          <img src="public\Cart.png" alt="cart" />
          <img src="public\Person.png" alt="person" />
          <img src="public\Line.png" alt="line" />
          <img src="public\FilterRight.png" alt="filter right" />
        </ul>
      </div>
    </div>
  );
}

export default NavSection;
