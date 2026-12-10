import style from "./HeroSection.module.css";
import PlayBtn from "../PlayBtn/PlayBtn";
import { useNavigate } from "react-router-dom";
import { PATHS } from "../../routes/paths";

function HeroSection() {
  const navigate = useNavigate();
  return (
    <section className={style.heroSection}>
      <div className={style.write_up}>
        <p className="font-normal">WELCOME TO MEP SILO</p>
        <h1 className="hero-font">
          Where Commerce Meets <br />
          Community
        </h1>
        <p className="font-normal">
          Simplify the way you manage markets, estates and plazas. Connect
          people,
          <br /> properties and operations through one intelligent
          infrastructure management platform.
        </p>
        <div className={style.hero_section_btn}>
          <button
            className="primary_btn_green"
            onClick={() => navigate(PATHS.login)}
          >
            LOGIN
          </button>
          <button
            className="primary_btn_brown"
            onClick={() => navigate(PATHS.register)}
          >
            SIGNUP
          </button>
        </div>
      </div>

      <div className={style.playBtnWrap}>
        <PlayBtn />
      </div>
    </section>
  );
}

export default HeroSection;
