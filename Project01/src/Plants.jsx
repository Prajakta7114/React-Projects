import React from "react";
import style from "./Plants.module.css";

function Plants({ data }) {
  return (
    <div className={style.container}>
      <div className={style.mainContainer}>
        <div className={style.plantHolder}>
          <h1>Best Selling Plants</h1>
          <p className={style.paragraph}>
            Easiest way to healthy life by buying your favorite plants{" "}
          </p>
          <button className={style.seeMore}>
            See more
            <img src="public/ArrowRight.png" alt="arrow right" />
          </button>
        </div>
        {data.map((item, index) => {
          return (
            <div key={index} className={style.Plants}>
              <img src={item.plantImg} className={style.img} />
              <strong>{item.name}</strong>{" "}
              <span>
                <p className={style.price}>{item.price}</p>
              </span>{" "}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Plants;
