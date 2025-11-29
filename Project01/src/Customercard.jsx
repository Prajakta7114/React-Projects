import React from "react";
import style from "./Customercard.module.css";
import CardHolder from "./CardHolder.jsx";
function Customercard({ data }) {
  return (
    <div className={style.MainContainer}>
      {data.map((item, index) => (
        <div key={index} className={style.container}>
          <p>{item.passage}</p>
          <CardHolder data={data} />
        </div>
      ))}
    </div>
  );
}

export default Customercard;
