import React, { useState } from 'react'
import style from './OfferPage.module.css';
import { useNavigate } from "react-router-dom";
import ShopNow from './ShopNow';
import Trending from './Trending';
import BottomNavigationBar from './BottomNavigationBar';

function OfferPage() {
  const[index, setIndex] = useState(0);
  const totalCard = 10;
  console.log("count of cards");
  

  const moveLeft = () => {
    if (index > 0){
      console.log("index increase when we click next arrow");
      setIndex(index - 1);
    }
  };

  const moveRight = () => {
    if(index < totalCard - 1){
      console.log("index decrease when we click next arrow");
      setIndex(index+1);
    }
 };


const navigate = useNavigate();
const goToShopNow = () => {
  console.log("in go to shop now");
  navigate("/shop-now");
};



  return (
    
    <div className={style.main}>
    <div className={style.container}>
        <div onClick={moveLeft} className={style.arrow}>
            <img className={style.leftArrow} src="\left-arrow.png" alt="left arrow" />
        </div>

        <div className={style.offerW}>
          
          <div className={style.offerContainer}
style={{ transform: `translateX(-${index * 84}vw)` }}>
              <div className={style.card}>
                <div className={style.text}>
                  <h1>FARM FRESH </h1>
                  <h1>VEGIES...</h1>
                  <button className={style.button} onClick={goToShopNow}> SHOP NOW</button>
                </div>
                <img className={style.cardImg} src="\I.PNG" alt="offer1" />
              </div>

          <div className={style.card}>
                <img className={style.cardImg1} src="\I3.PNG" alt="offer1" />
                <div className={style.text1}>
                  <h1>BUY TWO GET</h1>
                  <h1> TWO FREE!!</h1>
                  <button className={style.button} onClick={goToShopNow}> SHOP NOW</button>
                </div>
              </div>

          <div className={style.card}>
                <div className={style.text2}>
                  <h1>SUMMER SALE</h1>
                  <h1>IS LIVE NOW...</h1>
                  <button className={style.button} onClick={goToShopNow}> SHOP NOW</button>
                </div>
                <img className={style.cardImg} src="\I5.PNG" alt="offer1" />
              </div>

          <div className={style.card}>
                <div className={style.text3}>
                  <h1>STYLE COOL...</h1>
                  <h1>LOOK SMART</h1>
                  <button className={style.button} onClick={goToShopNow}> SHOP NOW</button>
                </div>
                <img className={style.cardImg} src="\I6.PNG" alt="offer1" />
              </div>

          <div className={style.card}>
                <div className={style.text4}>
                  <h1>SHOP MORE</h1>
                  <button className={style.button} onClick={goToShopNow}> SHOP NOW</button>
                </div>
                <img className={style.cardImg} src="\I7.PNG" alt="offer1" />
          </div>

          <div className={style.card}>
                <div className={style.text5}>
                  <h1>PLAY !!</h1>
                  <h1> AND WIN TOY....</h1>
                  <button className={style.button} onClick={goToShopNow}> SHOP NOW</button>
                </div>
                <img className={style.cardImg} src="\I8.PNG" alt="offer1" />
              </div>

              <div className={style.card}>
                <div className={style.text6}>
                  <h1 className={style.h1}>ONE TAP GROCERY ON THE WAY!!</h1>
                  <button className={style.button} onClick={goToShopNow}> SHOP NOW</button>
                  {/* <h1 className={style.h1}>GROCERY ON THE WAY!!</h1> */}
                </div>
                <img className={style.cardImg} src="\I9.PNG" alt="offer1" />
              </div>
          
          <div className={style.card}>
                <div className={style.text7}>
                  <h1>NEWLY LAUNCH </h1>
                  <h1>IPHONE..</h1>
                  <button className={style.button} onClick={goToShopNow}> SHOP NOW</button>
                </div>
                <img className={style.cardImg} src="\I10.PNG" alt="offer1" />
              </div>

            <div className={style.card}>
                <div className={style.text8}>
                  <h1>SHOPPING CART IS READY</h1>
                  <button className={style.button} onClick={goToShopNow}> SHOP NOW</button>
                </div>
                <img className={style.cardImg} src="\I2.PNG" alt="offer1" />
              </div>

              <div className={style.card}>
                <div className={style.text9}>
                  <h1>STYLE MOREEEE</h1>
                  <button className={style.button} onClick={goToShopNow}> SHOP NOW</button>
                </div>
                <img className={style.cardImg} src="\I4.PNG" alt="offer1" />
          </div>
          </div>

        </div>









        <div className={style.arrow}>
          <img onClick={moveRight} className={style.rightArrow} src="\right-arrow.png" alt="right arrow" />
        </div>
    </div>

    <div className={style.trendingCompo}>
      <Trending/>
    </div>

    <div className={style.bottom}>
      <BottomNavigationBar/>
      {/* <h3 className={style.heading}> @ All Right Reserved 2025 COLOSSAlCART</h3> */}
    </div>

</div>

  )
}

export default OfferPage