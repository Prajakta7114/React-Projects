import React from "react";
import style from "./Cardholder.module.css";

function CardHolder({ data }) {
  return (
    <div className={style.mainContainer}>
      {data.map((item, index) => (
        <div key={index} className={style.card}>
          <img src={item.cardimg} className={style.img} />
          <div className={style.textBox}>
            <strong>{item.cardname}</strong>
            <span className={style.prof}>{item.proffesion}</span>
          </div>
          <div className={style.rating}>
            <img src="public\StarFill.png" alt="star" />
            <span>{item.rating}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CardHolder;
