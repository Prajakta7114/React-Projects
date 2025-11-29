import React from "react";
import Categorycard from "./Categorycard.jsx";
import style from "./Category.module.css";

function Catregory({ data, handleClick }) {
  return (
    <div className={style.mainContainer}>
      <strong className={style.heading}>Categories</strong>
      <span>
        <p className={style.passage}>Find what you are looking for</p>
      </span>
      <div className={style.cardContainer}>
        <div className={style.subConatiner}>
          <Categorycard data={data} />
        </div>
        <div className={style.buttonHolder}>
          <button className={style.button} onClick={handleClick}>
            Explore
            <img
              className={style.img}
              src="public/ArrowRight.png"
              alt="arrow right"
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default React.memo(Catregory);
