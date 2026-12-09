import AboutHeroSection from "../../components/AboutHeroSection/AboutHeroSection";
import AboutUndersMep from "../../components/AboutUndersMep/AboutUndersMep";
import ChallengeSection from "../../components/ChallengeSection/ChallengeSection";
import AboutFacilsol from "../../components/AboutFacilsol/AboutFacilsol";
import style from "./About.module.css";

function About() {
  return (
    <section className={style.about}>
      <AboutHeroSection />
      <AboutUndersMep />
      <ChallengeSection />
      <AboutFacilsol />
    </section>
  );
}

export default About;
