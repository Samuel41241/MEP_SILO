import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import style from "./AboutFacilsol.module.css";
import dotSmoke from "../../assets/dot_smoke.png";
import { facilityIntro, FacilitySols } from "../../data/facilitySolutions";
import { PATHS } from "../../routes/paths";

function FacilitySolutions() {
  const navigate = useNavigate();

  return (
    <section id="facility-solutions" className={style.container}>
      {/* Shown once */}
      <div className={style.intro}>
        <p className={style.eyebrow}>{facilityIntro.heading}</p>
        <h2>{facilityIntro.title}</h2>
        <p className={style.introText}>{facilityIntro.label}</p>
      </div>

      {/* Repeated for each facility */}
      {FacilitySols.map((item, index) => (
        <article
          key={item.id}
          className={`${style.row} ${index % 2 === 1 ? style.reverse : ""}`}
        >
          <div className={style.media}>
            <img src={dotSmoke} alt="" className={style.dots} />
            <img src={item.image} alt={item.name} className={style.photo} />
            <span className={style.badge}>{item.name}</span>
          </div>

          <div className={style.content}>
            <p className={style.eyebrow}>{item.name}</p>
            <h3>{item.title}</h3>
            <p className={style.description}>{item.description}</p>

            <h4>Key capabilities</h4>
            <ul className={style.capabilities}>
              {item.capabilities.map((text) => (
                <li key={text}>
                  <FontAwesomeIcon icon={faCheck} />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <div className={style.value}>
              <h5>Operational value</h5>
              <p>{item.value}</p>
            </div>

            <div className={style.actions}>
              <button
                type="button"
                className="primary_btn_green"
                onClick={() => navigate(PATHS.register)}
              >
                {item.buttonLabel}
              </button>
              <a href="#platform-modules" className={style.moduleLink}>
                Explore platform modules <FontAwesomeIcon icon={faArrowRight} />
              </a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export default FacilitySolutions;
