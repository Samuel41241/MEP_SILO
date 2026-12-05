import style from "./Header.module.css";
import { Link } from "react-router-dom";
import { navLinks } from "../../data/navLinks";
import logo from "../../assets/MEP_Silo_Logo.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

function Header() {
  return (
    <header className={style.header_container}>
      <img src={logo} alt="Mep silo logo" />
      <nav className={style.nav_link}>
        {navLinks.map((link) => (
          <Link key={link.id} to={link.path} className={style.link_item}>
            {link.label}
          </Link>
        ))}
      </nav>
      <button className="primary_btn_brown">GET STARTED</button>
      <FontAwesomeIcon icon={faBars} className={style.hamborger} />
    </header>
  );
}

export default Header;
