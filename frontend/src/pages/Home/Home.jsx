// pages/Home/Home.jsx
import HeroSection from "../../components/HeroSection/HeroSection";

import Stats from "../../components/Stats/Stats";
import RecentDeal from "../../components/RecentDeal/RecentDeal";
import WhatToExpect from "../../components/WhatToExpect/WhatToExpect";
import Gallery from "../../components/Gallery/Gallery";
import style from "./Home.module.css";

function Home() {
  return (
    <section className={style.home}>
      <HeroSection />

      <Stats />
      <RecentDeal />
      <WhatToExpect />
      <Gallery />
    </section>
  );
}

export default Home;
