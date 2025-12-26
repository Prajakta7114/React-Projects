import React from "react";
import style from "./TrendingDetails.module.css";

function TrendingDetails({ data, title }) {
  return (
    <div className={style.wrapper}>
      <h2 className={style.heading}>{title}</h2>

      <div className={style.grid}>
        {data.map((item) => (
          <div key={item.id} className={style.card}>
            <img src={item.img} alt={item.name} />
            <h4>{item.name}</h4>
            <p>₹ {item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrendingDetails;
