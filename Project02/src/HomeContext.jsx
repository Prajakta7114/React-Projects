import { createContext, useState } from "react";

export const HomeContext = createContext();

export function HomeProvider({ children }) {
  const [homeCategory, setHomeCategory] = useState("");
  const [cartItems, setCartItems] = useState([]); 
  
  const addToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
  };

  return (
    <HomeContext.Provider
      value={{ homeCategory, setHomeCategory, cartItems, addToCart }}
    >
      {children}
    </HomeContext.Provider>
  );
}
