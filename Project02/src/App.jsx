import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import HomePage from './HomePage'
import ShopNow from './ShopNow'; 
import Login from './Login';
import Cart from './Cart';
import { HomeProvider } from "./HomeContext";
import {BrowserRouter, Routes, Route} from "react-router-dom";

function App() {
  // useEffect(() => {
  //   const handleClose = () => {
  //     localStorage.removeItem("cart");
  //     localStorage.removeItem("lastSearch");
  //   };

  //   window.addEventListener("beforeunload", handleClose);

  //   return () => {
  //     window.removeEventListener("beforeunload", handleClose);
  //   };
  // }, []);

  

  return (
    <>
     <BrowserRouter>
     <HomeProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop-now" element={<ShopNow />} />
        <Route path="/login" element={<Login />}/>
        <Route path="/cart" element={<Cart />}/>
      </Routes>
     </HomeProvider> 
    </BrowserRouter>
    </>
  )
}

export default App
