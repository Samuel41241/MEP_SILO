import style from "./Footer.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import {
  faFacebook,
  faTwitter,
  faInstagram,
  faPinterest,
} from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faLocation,
  faPhone,
  faPlay,
} from "@fortawesome/free-solid-svg-icons";

import MEP_Silo_Logo from "../../assets/MEP_Silo_Logo.svg";

function Footer() {
  return (
    <div className={style.footer_container}>
      <div className={style.foot_main_content}>
        <div className={style.content_1_with_log0}>
          <img src={MEP_Silo_Logo} alt="Mep Silo Logo" />
          <p>
            MEP Silo is the Upcoming Infrastructure management <br /> platform
            for; Markets, Estates, and Plazas in Africa. <br /> Developed and
            Launched in 2026 by Stable Shield Solutions.
          </p>
          <div className={style.social_media}>
            <FontAwesomeIcon icon={faFacebook} />
            <FontAwesomeIcon icon={faTwitter} />
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faPinterest} />
          </div>
        </div>
        <div className={style.quick_links}>
          <h3>Quick Links</h3>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faPlay} />
            <p>Home</p>
          </div>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faPlay} />
            <p>About Us</p>
          </div>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faPlay} />
            <p>Check-in</p>
          </div>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faPlay} />
            <p>Check-out</p>
          </div>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faPlay} />
            <p>Blog</p>
          </div>
        </div>
        <div className={style.quick_links}>
          <h3>Other Links</h3>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faPlay} />
            <p>Partners</p>
          </div>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faPlay} />
            <p>Disclaimer</p>
          </div>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faPlay} />
            <p>Markets</p>
          </div>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faPlay} />
            <p>Estate</p>
          </div>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faPlay} />
            <p>Plazas</p>
          </div>
        </div>
        <div className={style.quick_links}>
          <h3>Contacts</h3>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faLocation} />
            <p>Abuja, Nigeria</p>
          </div>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faEnvelope} />
            <p>info@stableshield.com</p>
          </div>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faPhone} />
            <p>(+234)9156234696</p>
          </div>
        </div>
      </div>
      <div className={style.stableshieldinfo}>
        <div className={style.phone_mail_cont}>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faEnvelope} />
            <p>info@stableshield.com</p>
          </div>
          <div className={style.q_links}>
            <FontAwesomeIcon icon={faPhone} />
            <p>(+234)9156234696</p>
          </div>
        </div>
        <div className="social_handles">
          <div className="social_media">
            <FontAwesomeIcon icon={faFacebook} />
            <FontAwesomeIcon icon={faTwitter} />
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faPinterest} />
          </div>
        </div>
      </div>

      <p className={style.horizontal_line}>
        Copyright © {new Date().getFullYear()} StableShield Solutions. All
        rights reserved.
      </p>
    </div>
  );
}

export default Footer;
