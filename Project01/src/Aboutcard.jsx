import React from "react";
import style from "./Aboutcard.module.css";

function Aboutcard({ data }) {
  return (
    <div className={style.mainContainer}>
      <div className={style.cardHolder}>
        {data.map((item, index) => (
          <div key={index} className={style.container}>
            <img src={item.logo} className={style.logo} />
            <h3>{item.logoh}</h3>
            <p className={style.passage}>{item.logop}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Aboutcard;
