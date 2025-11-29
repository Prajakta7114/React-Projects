import style from "./About.module.css";
import Aboutcard from "./Aboutcard.jsx";

function About({ data }) {
  return (
    <div className={style.Container}>
      <span>
        <h1>About Us</h1>
        <p className={style.passage}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>{" "}
      </span>
      <Aboutcard data={data} />
    </div>
  );
}

export default About;
