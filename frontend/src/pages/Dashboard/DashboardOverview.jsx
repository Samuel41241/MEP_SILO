// pages/Dashboard/DashboardOverview.jsx
import DashboardTopBar from "../../components/Dashboard/DashboardTopBar/DashboardTopBar";
import OnboardingBanner from "../../components/Dashboard/OnboardingBanner/OnboardingBanner";
import StatsRow from "../../components/Dashboard/StatsRow/StatsRow";
import RecentAllocations from "../../components/Dashboard/RecentAllocations/RecentAllocations";
import MaintenanceStatus from "../../components/Dashboard/MaintenanceStatus/MaintenanceStatus";
import FinancialHistory from "../../components/Dashboard/FinancialHistory/FinancialHistory";
import QuickActions from "../../components/Dashboard/QuickActions/QuickActions";
import style from "./DashboardOverview.module.css";

function DashboardOverview() {
  return (
    <>
      <DashboardTopBar />
      <div className={style.content}>
        <OnboardingBanner />
        <StatsRow />
        <div className={style.row}>
          <RecentAllocations />
          <MaintenanceStatus />
        </div>
        <div className={style.row}>
          <FinancialHistory />
          <QuickActions />
        </div>
      </div>
    </>
  );
}

export default DashboardOverview;
