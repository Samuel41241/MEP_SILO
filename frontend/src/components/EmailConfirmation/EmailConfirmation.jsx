import { useNavigate } from "react-router-dom";
import style from "./EmailConfirmation.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faQuoteLeft,
  faCircleCheck,
  faChevronLeft,
} from "@fortawesome/free-solid-svg-icons";
import loginImage from "../../assets/loginImage.jpg";
import logo from "../../assets/MEP_Silo_Logo.svg";
import InboxIcon from "../../assets/InboxIcon.png";

function EmailConfirmation() {
  const navigate = useNavigate();

  return (
    <div className={style.EmailConfirmationContainer}>
      {/* Left hand side: image */}
      <div
        className="loginImagDiv"
        style={{ backgroundImage: `url(${loginImage})` }}
      >
        <img src={logo} alt="Mep Silo Logo" />
        <div>
          <FontAwesomeIcon icon={faQuoteLeft} />
        </div>
        <p>
          " We shape our buildings; thereafter they <br /> shape us."
        </p>
        <div className="quotebyWiston">
          <p>
            Winston Churchill <FontAwesomeIcon icon={faCircleCheck} />
          </p>
        </div>
      </div>

      {/* Right hand side */}
      <div className="leftHandForm">
        <button type="button" className="backBtn" onClick={() => navigate(-1)}>
          <FontAwesomeIcon icon={faChevronLeft} /> Back
        </button>

        <div className="confirmContent">
          <h2>Email Confirmation</h2>
          <p>
            We have sent you an email, check your inbox <br />
            and complete your account confirmation
          </p>
          <img src={InboxIcon} alt="Open envelope with a letter" />
          <button
            type="button"
            className="confirmBtn"
            onClick={() => navigate("/login")}
          >
            Go back
          </button>
        </div>

        <div className="confirmFooter">
          <select aria-label="Language" defaultValue="en-US">
            <option value="en-US">English (United States)</option>
            <option value="en-GB">English (United Kingdom)</option>
          </select>
          <a href="#help">Help</a>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </div>
      </div>
    </div>
  );
}

export default EmailConfirmation;
