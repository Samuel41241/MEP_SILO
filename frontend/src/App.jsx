import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";

import DevIndex from "./pages/Dev/DevIndex";
import Header from "./components/Header/Header";
import HeroSection from "./components/HeroSection/HeroSection";
import PlayBtn from "./components/PlayBtn/PlayBtn";
import Footer from "./components/Footer/Footer";
import Stats from "./components/Stats/Stats";
import RecentDeal from "./components/RecentDeal/RecentDeal";
import WhatToExpect from "./components/WhatToExpect/WhatToExpect";
import Gallery from "./components/Gallery/Gallery";

function App() {
  return (
    <Routes>
      {/* Real pages, wrapped with Header and Footer */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        {/* later: <Route path="/about" element={<About />} /> */}
      </Route>

      {/* Preview routes: components alone, dev only */}
      {import.meta.env.DEV && (
        <>
          <Route path="/dev" element={<DevIndex />} />
          <Route path="/dev/header" element={<Header />} />
          <Route path="/dev/hero" element={<HeroSection />} />
          <Route path="/dev/playbtn" element={<PlayBtn />} />
          <Route path="/dev/footer" element={<Footer />} />
          <Route path="/dev/stats" element={<Stats />} />
          <Route path="/dev/recentdeal" element={<RecentDeal />} />
          <Route path="/dev/whattoexpect" element={<WhatToExpect />} />
          <Route path="/dev/gallery" element={<Gallery />} />
        </>
      )}
    </Routes>
  );
}

export default App;
