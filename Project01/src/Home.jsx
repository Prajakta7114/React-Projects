import React from "react";
import style from "./Demo.module.css";

function Home({ data }) {
  return (
    <div className={style.mainContainer}>
      <div className={style.container}>
        <div className={style.sectionText}>
          <h1 className={style.heading}>Buy your dream plants</h1>
          <div className={style.speciesContainer}>
            <div className={style.species}>
              <p className={style.count}>
                <span className={style.number}>50+</span>
                <span className={style.label}>Plant Species</span>
              </p>
            </div>

            <div className={style.customer}>
              <p className={style.count}>
                <span className={style.number}>100+</span>
                <span className={style.label}>Customers</span>
              </p>
            </div>
          </div>
          <div className={style.search}>
            <p>What are you looking for?</p>
            <div className={style.searching}>
              <img src="public/Search.png" alt="serch" />
            </div>
          </div>
        </div>
        <div className={style.sectionImg}>
          <img
            className={style.firstImg}
            src="public/Vector 186.png"
            alt="1stimg"
          />
          <img
            className={style.secondImg}
            src="public/plant-in-hand.png"
            alt="plant in hand"
          />
          <img
            className={style.thirdImg}
            src="public/Vector 187.png"
            alt="3rdimg"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
