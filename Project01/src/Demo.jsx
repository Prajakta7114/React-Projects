import { useCallback, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import style from "./Demo.module.css";
import NavSection from "./NavSection.jsx";
import Plants from "./Plants.jsx";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Category from "./Category.jsx";
import Customer from "./Customer.jsx";
import Navigation from "./Navigation.jsx";

function Demo() {
  const data = [
    {
      plantImg: "public/first-img.jpg",
      name: "Natural Plants",
      price: "₱ 1,400.00",
      logo: "public/Group 1.png",
      logoh: "Large Assortment",
      logop:
        "we offer many different types of products with fewer variations in each category.",
      categoryimg: "public/Frame 36.png",
      categoryname: "Natural Plants",
      passage:
        "Jorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
      cardimg: "public/Group 9.png",
      cardname: "John Doe",
      proffesion: "Youtuber",
      rating: "4.5",
      navimg: "public/Group 11.png",
    },
    {
      plantImg: "public/second-img.jpg",
      name: "Artificial Plants",
      price: "₱ 900.00",
      logo: "public/Group 1 (1).png",
      logoh: "Fast & Free Shipping",
      logop:
        "4-day or less delivery time, free shipping and an expedited delivery option.",
      categoryimg: "public/Frame 37.png",
      categoryname: "Plant Accessories",
      categoryp: "Horem ipsum dolor sit amet, consectetur adipiscing elit.",
      passage:
        "Jorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
      cardimg: "public/Group 10.png",
      cardname: "John Doe",
      proffesion: "Youtuber",
      rating: "4.5",
      navimg: "public/Group 12.png",
    },
    {
      plantImg: "public/Frame 7.png",
      name: "Artificial Plants",
      price: "₱ 3,500.00",
      logo: "public/Group 1 (2).png",
      logoh: "24/7 Support",
      logop: "answers to any business related inquiry 24/7 and in real-time.",
      categoryimg: "public/Frame 38.png",
      categoryname: "Artificial Plants",
      passage:
        "Jorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
      cardimg: "public/Group 10.png",
      cardname: "John Doe",
      proffesion: "Youtuber",
      rating: "4.5",
      navimg: "public/Group 13.png",
    },
  ];
  const [color, setColor] = useState("white");
  const handleClick = useCallback(() => {
    console.log("Clicked");
    setColor((prev) => (prev === "white" ? "#f8ddf8ff" : "white"));
  }, []);

  return (
    <div>
      <NavSection />
      <Home data={data} />
      <Plants data={data} />
      <About data={data} />
      <Category data={data} handleClick={handleClick} />
      <Customer data={data} color={color} />
      <Navigation data={data} />
    </div>
  );
}

export default Demo;
