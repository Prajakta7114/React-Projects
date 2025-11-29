import React from "react";
import style from "./Navigation.module.css";

function Navigation({ data }) {
  return (
    <div className={style.mainConatiner}>
      <div className={style.container1}>
        <img className={style.img} src="public/GREENMIND.png" alt="logo" />
        <span className={style.passage}>
          We help you find <br />
          your dream plant
        </span>
        <div className={style.logoContainer}>
          {data.map((item, index) => (
            <div key={index} className={style.logoContainer}>
              <img className={style.logo} src={item.navimg} alt="logos" />
            </div>
          ))}
        </div>
        <p className={style.paragraph}>
          2023 all Right Reserved Term of use GREENMIND
        </p>
      </div>
      <div className={style.container2}>
        <div className={style.container}>
          <div className={style.card}>
            <h3 className={style.headline}>Information</h3>
            <p>About</p>
            <p>Product</p>
            <p>Blog</p>
          </div>
          <div className={style.card}>
            <h3 className={style.headline}>Company</h3>
            <p>Community</p>
            <p>Career</p>
            <p>Our story</p>
          </div>
          <div className={style.card}>
            <h3 className={style.headline}>Contact</h3>
            <p>Getting Started</p>
            <p>Pricing</p>
            <p>Resources</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navigation;
