// layouts/DashboardLayout.jsx
import { Outlet } from "react-router-dom";
import SideBar from "../components/Dashboard/SideBar/SideBar";
import style from "./DashboardLayout.module.css";

function DashboardLayout() {
  return (
    <div className={style.shell}>
      <SideBar />
      <main className={style.main}>
        <Outlet /> {/* the current dashboard page renders here */}
      </main>
    </div>
  );
}

export default DashboardLayout;
