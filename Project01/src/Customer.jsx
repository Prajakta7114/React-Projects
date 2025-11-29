import React from "react";
import style from "./Customer.module.css";
import Customercard from "./Customercard";
function Customer({ data, color }) {
  return (
    <div className={style.mainContainer} style={{ backgroundColor: color }}>
      <div className={style.holder}>
        <h1>
          What customers say about <br /> GREEMIND?
        </h1>
        <img className={style.scrollImg} src="public/Frame 49.png" alt=" img" />
      </div>
      <div className={style.container}>
        <Customercard data={data} />
      </div>
    </div>
  );
}

export default Customer;
