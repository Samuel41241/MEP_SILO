import style from "./AboutHeroSection.module.css";
import { Link } from "react-router-dom";
import { aboutLinks } from "../../data/aboutLinks";

function AboutHeroSection() {
  return (
    <section className={style.heroSection}>
      <div className={style.write_up}>
        {/* new: breadcrumb */}
        <nav className={style.breadcrumb} aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>About Us</span>
        </nav>

        <p className={`font-normal ${style.eyebrow}`}>DISCOVER MEP SILO</p>
        <h1 className="hero-font">
          The infrastructure behind better-managed communities.
        </h1>
        <p className={`font-normal ${style.lead}`}>
          From the first shop allocation to the everyday management of an entire
          estate or plaza, MEP Silo is designed to connect your spaces, people,
          records and operations.
        </p>
        <div className={style.hero_section_btn}>
          <button className="primary_btn_green">REGISTER YOUR FACILITY</button>
          <button className="primary_btn_brown">EXPLORE THE PLATFORM</button>
        </div>
      </div>

      <div className="aboutLinksDiv">
        <nav className={style.nav_link}>
          {aboutLinks.map((link) => (
            <Link key={link.id} to={link.path} className={style.link_item}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

export default AboutHeroSection;
