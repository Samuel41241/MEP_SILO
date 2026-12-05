import style from "./HeroSection.module.css";
import PlayBtn from "../PlayBtn/PlayBtn";

function HeroSection() {
  return (
    <section className={style.heroSection}>
      <div className={style.write_up}>
        <p className="font-normal">WELCOME TO MEP SILO</p>
        <h1 className="hero-font">
          Where Commerce Meets <br />
          Community
        </h1>
        <p className="font-normal">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Perspiciatis
          totam fuga rerum rem impedit eaque voluptates! Consequuntur
          reprehenderit doloribus error.
        </p>
        <div className={style.hero_section_btn}>
          <button className="primary_btn_green">LOGIN</button>
          <button className="primary_btn_brown">SIGNUP</button>
        </div>
      </div>

      <div className={style.playBtnWrap}>
        <PlayBtn />
      </div>
    </section>
  );
}

export default HeroSection;
