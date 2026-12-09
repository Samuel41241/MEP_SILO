import { useState } from "react"; // new
import style from "./LoginForm.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faQuoteLeft,
  faCircleCheck,
  faEye, // new
  faEyeSlash, // new
} from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import loginImage from "../../assets/loginImage.jpg";
import logo from "../../assets/MEP_Silo_Logo.svg";
import { Link } from "react-router-dom";
import { PATHS } from "../../routes/paths";

function Login() {
  const [showPassword, setShowPassword] = useState(false); // new: false = hidden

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

      {/* Right hand side: form (your comment said "Left" twice) */}
      <div className="leftHandForm">
        <p>
          <span>&lt;</span> <Link to={PATHS.home}> Back</Link>
        </p>
        <img src={logo} alt="Mep Silo logo" />
        <div className="mainLoginForm">
          <p>Welcome Back to </p>
          <h3>MEP SILO</h3>
          <p>Please Login</p>

          {/* changed: action="loginForm" was invalid, use onSubmit later */}
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="formGroup">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="trial@gmail.com" />
            </div>

            <div className="formGroup">
              <label htmlFor="password">Password</label>
              <div className="passwordField">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="*********"
                />
                <button
                  type="button"
                  className="eyeBtn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                </button>
              </div>
            </div>

            <div className="rememberMe">
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <span>Forgot Password?</span>
            </div>

            <button type="submit" className="loginSubmitBtn">
              Log In
            </button>
            <p>Or Continue With</p>

            <div className="facebookGoogle">
              <button type="button">
                <FontAwesomeIcon icon={faGoogle} /> Google
              </button>
              <button type="button">
                <FontAwesomeIcon icon={faFacebook} /> Facebook{" "}
                {/* changed: said "Google" */}
              </button>
            </div>

            <p>
              New here?{" "}
              <span>
                <Link to={PATHS.register}>Create an account</Link>
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
