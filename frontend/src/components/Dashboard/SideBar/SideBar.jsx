import style from "./SideBar.module.css";
import logo from "../../../assets/MEP_Silo_Logo.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { NavLink, useNavigate } from "react-router-dom";
import { sidebarLinks } from "../../../data/sideBarLinks.js";

// hard-coded for now; later this comes from the logged-in user
const user = { name: "Bob Tom", role: "Master Administrator" };

// "Bob Tom" -> "BT"
const initials = user.name
  .split(" ")
  .map((word) => word[0])
  .join("")
  .toUpperCase();

function SideBar() {
  const navigate = useNavigate();

  return (
    <div className={style.sideBarContainer}>
      <img src={logo} alt="Mep silo Logo" />

      <nav>
        {sidebarLinks.map((item) => (
          <NavLink key={item.id} to={item.path} className={style.sideLink}>
            <FontAwesomeIcon icon={item.icon} className={style.sideIcon} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="userLogWrapper">
        <p className="userAvatar">{initials}</p>
        <div className="userLogName">
          <h4>{user.name}</h4>
          <p>{user.role}</p>
        </div>
        <button
          type="button"
          className="logoutBtn"
          aria-label="Log out"
          onClick={() => navigate("/login")}
        >
          <FontAwesomeIcon icon={faRightFromBracket} />
        </button>
      </div>
    </div>
  );
}

export default SideBar;
