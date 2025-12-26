import React from 'react';
import style from './Login.module.css'; 

function Login() {
      console.log("in login");

  return (
    <div className={style.loginPage}>
      <h1 className={style.h1}>WELCOME TO COLOSSALCART</h1>

      <div className={style.loginProfile}>
        <img
          className={style.profilePicLarge}
          src="\profile.png"
          alt="profile"
        />
        <h2>USER TESTING</h2>
        <p>xyz@gmail.com</p>

        <div className={style.profileActions}>
          <button className={style.profileButton}>Added Cart</button>
          <button className={style.profileButton}>Payment</button>
          <button className={style.profileButton}>Favorites</button>
          <button className={style.profileButton}> Logout</button>
        </div>
      </div>
    </div>
  );
}

export default Login;
