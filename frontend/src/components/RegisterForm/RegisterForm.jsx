import { useState } from "react";
import style from "./RegisterForm.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faQuoteLeft,
  faCircleCheck,
  faEye,
  faEyeSlash,
} from "@fortawesome/free-solid-svg-icons";
import loginImage from "../../assets/loginImage.jpg";
import logo from "../../assets/MEP_Silo_Logo.svg";
import { Link } from "react-router-dom";
import { PATHS } from "../../routes/paths";

function RegisterForm() {
  // one switch per password field
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className={style.LoginMainContainer}>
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

      {/* Right hand side: form */}
      <div className="leftHandForm">
        <p>
          <span>&lt;</span> <Link to={PATHS.home}> Back</Link>
        </p>
        <img src={logo} alt="Mep Silo logo" />
        <div className="mainLoginForm">
          <p>Welcome to</p>
          <h3>MEP SILO</h3>
          <p>Enter your information below to continue</p>

          <form onSubmit={(e) => e.preventDefault()}>
            {/* Email: full width */}
            <div className="formGroup">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="Hassan@gmail.com" />
            </div>

            {/* First name + Last name: one row, two columns */}
            <div className="formRow">
              <div className="formGroup">
                <label htmlFor="firstName">First name</label>
                <input id="firstName" type="text" placeholder="Kamsi" />
              </div>
              <div className="formGroup">
                <label htmlFor="lastName">Last name</label>
                <input id="lastName" type="text" placeholder="Hassan" />
              </div>
            </div>

            {/* Create password + Confirm password: one row, each with an eye */}
            <div className="formRow">
              <div className="formGroup">
                <label htmlFor="createPassword">Create Password</label>
                <div className="passwordField">
                  <input
                    id="createPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="*********"
                  />
                  <button
                    type="button"
                    className="eyeBtn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                  </button>
                </div>
              </div>

              <div className="formGroup">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="passwordField">
                  <input
                    id="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    placeholder="*********"
                  />
                  <button
                    type="button"
                    className="eyeBtn"
                    onClick={() => setShowConfirm(!showConfirm)}
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                  >
                    <FontAwesomeIcon icon={showConfirm ? faEyeSlash : faEye} />
                  </button>
                </div>
              </div>
            </div>

            <button type="submit" className="registerSubmitBtn">
              Create Account
            </button>

            {/* The original design says "Register Here", but this link should go to login */}
            <p>
              Already have an account?{" "}
              <span>
                <Link to={PATHS.login}>Login Here</Link>
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RegisterForm;
