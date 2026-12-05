// pages/Home/Home.jsx
import HeroSection from "../../components/HeroSection/HeroSection";

import Stats from "../../components/Stats/Stats";
import RecentDeal from "../../components/RecentDeal/RecentDeal";

import style from "./Home.module.css";

function Home() {
  return (
    <section className={style.home}>
      <HeroSection />

      <Stats />
      <RecentDeal />
    </section>
  );
}

export default Home;
