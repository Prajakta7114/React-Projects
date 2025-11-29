import React from "react";
import style from "./Categorycard.module.css";

function Categorycard({ data }) {
  return (
    <div className={style.main}>
      {data.map((item, index) => (
        <div key={index} className={style.container}>
          <img
            src={item.categoryimg}
            alt={item.categoryname}
            className={style.img}
          />
          <h3>{item.categoryname}</h3>
          <p className={style.passage}>{item.categoryp}</p>
        </div>
      ))}
    </div>
  );
}

export default Categorycard;
