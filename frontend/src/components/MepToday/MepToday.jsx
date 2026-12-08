import style from "./MepToday.module.css";
import meptodayImag_1 from "../../assets/meptodayImag_1.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import meptodaycard_1 from "../../assets/meptodaycard_1.png";
import meptodaycard_2 from "../../assets/meptodaycard_2.jpg";
import meptodaycard_3 from "../../assets/meptodaycard_3.jpg";

function MepToday() {
  return (
    <div className={style.MepTodayMainCainter}>
      <div
        className="first_partwrapper"
        style={{ backgroundImage: `url(${meptodayImag_1})` }}
      >
        <h2>Set up your MEP Today,Enjoy the Profits</h2>
        <p>Register and set up your Market, Estate or Plaza with us today.</p>
        <button className="primary_btn_green">Get Started</button>
      </div>
      {/* Current Customer Cards */}
      <div className="currentCustomerCards_Wrapper">
        <div className="first_Section_CC">
          <div className="leftWriteUp">
            <p>Current Customers</p>
            <h2>Live MEP’s (Markets, Esates and Plazas.)</h2>
            <p>
              SIGN UP <FontAwesomeIcon icon={faArrowRight} />
            </p>
          </div>
        </div>
        <div className="currentCustomerCards">
          <div className="currentCustomerCard">
            <img src={meptodaycard_1} alt="Mep Today image 1" />
            <div className="currentcustomercardBTN">
              <button className="primary_btn_green">General</button>
              <button className=".primary_btn_brown">Modern</button>
            </div>
            <h3>
              Kamar Estate and <br /> Apartments, Kwali
            </h3>
            <p>
              Lorem ipsum is dummy text used to <br />
              fill layouts so designers can focus.
            </p>
            <p>
              VISIT SITE <FontAwesomeIcon icon={faArrowRight} />
            </p>
          </div>
          <div className="currentCustomerCard">
            <img src={meptodaycard_2} alt="Mep Today image 1" />
            <div className="currentcustomercardBTN">
              <button className="primary_btn_green">Plaza</button>
              <button className=".primary_btn_brown">Modern</button>
            </div>
            <h3>
              Indo Plaza and Stores,
              <br /> Nyanya.
            </h3>
            <p>
              Lorem ipsum is dummy text used to <br />
              fill layouts so designers can focus.
            </p>
            <p>
              VISIT SITE <FontAwesomeIcon icon={faArrowRight} />
            </p>
          </div>
          <div className="currentCustomerCard">
            <img src={meptodaycard_3} alt="Mep Today image 1" />
            <div className="currentcustomercardBTN">
              <button className="primary_btn_green">Market</button>
              <button className=".primary_btn_brown">Traditional</button>
            </div>
            <h3>
              Garki Modern Market,
              <br /> Garki.{" "}
            </h3>
            <p>
              Lorem ipsum is dummy text used to <br />
              fill layouts so designers can focus.
            </p>
            <p>
              VISIT SITE <FontAwesomeIcon icon={faArrowRight} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MepToday;
