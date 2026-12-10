import { Routes, Route } from "react-router-dom";

import { PATHS } from "./routes/paths";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import EmailConfirmation from "./pages/emailConfirmation/emailConfirmation";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardOverview from "./pages/Dashboard/DashboardOverview";
import ProtectedRoute from "./routes/ProtectedRoute";

import DevIndex from "./pages/Dev/DevIndex";
import Header from "./components/Header/Header";
import HeroSection from "./components/HeroSection/HeroSection";
import PlayBtn from "./components/PlayBtn/PlayBtn";
import Footer from "./components/Footer/Footer";
import Stats from "./components/Stats/Stats";
import RecentDeal from "./components/RecentDeal/RecentDeal";
import WhatToExpect from "./components/WhatToExpect/WhatToExpect";
import Gallery from "./components/Gallery/Gallery";
import ReviewTestimony from "./components/ReviewTestimony/ReviewTestimony";
import MepToday from "./components/MepToday/MepToday";
import LoginForm from "./components/LoginForm/LoginForm";
import RegisterForm from "./components/RegisterForm/RegisterForm";
import SideBar from "./components/Dashboard/SideBar/SideBar";
import AboutHeroSection from "./components/AboutHeroSection/AboutHeroSection";
import AboutUndersMep from "./components/AboutUndersMep/AboutUndersMep";
import ChallengeSection from "./components/ChallengeSection/ChallengeSection";
import AboutFacilsol from "./components/AboutFacilsol/AboutFacilsol";
import DashboardTopBar from "./components/Dashboard/DashboardTopBar/DashboardTopBar";
import OnboardingBanner from "./components/Dashboard/OnboardingBanner/OnboardingBanner";
import StatsRow from "./components/Dashboard/StatsRow/StatsRow";

function App() {
  return (
    <Routes>
      {/* Real pages, wrapped with Header and Footer */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* later: <Route path="/about" element={<About />} /> */}
      </Route>
      {/* Real, protected (add when ready) */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardOverview />} />
        </Route>
      </Route>
      <Route path={PATHS.login} element={<Login />} />
      <Route path={PATHS.register} element={<Register />} />

      <Route path={PATHS.emailConfirmation} element={<EmailConfirmation />} />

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
          <Route path="/dev/reviewtestimony" element={<ReviewTestimony />} />
          <Route path="/dev/meptoday" element={<MepToday />} />
          <Route path="/dev/loginform" element={<LoginForm />} />
          <Route path="dev/registerform" element={<RegisterForm />} />
          <Route path="dev/sidebar" element={<SideBar />} />
          <Route path="dev/aboutherosection" element={<AboutHeroSection />} />
          <Route path="dev/aboutundersmep" element={<AboutUndersMep />} />
          <Route path="dev/challengesection" element={<ChallengeSection />} />
          <Route path="dev/aboutfacilsol" element={<AboutFacilsol />} />
          <Route path="dev/dashboardtopBar" element={<DashboardTopBar />} />
          <Route path="dev/onboardingbanner" element={<OnboardingBanner />} />
          <Route path="dev/statsrow" element={<StatsRow />} />
          <Route element={<DashboardLayout />}>
            <Route path="/dev/dashboard" element={<DashboardOverview />} />
          </Route>
        </>
      )}
    </Routes>
  );
}

export default App;
