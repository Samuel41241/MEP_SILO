// src/data/sidebarLinks.js
import {
  faChartPie,
  faGlobe,
  faMapLocationDot,
  faFileLines,
  faMoneyBillWave,
  faScrewdriverWrench,
  faUsers,
  faGear,
} from "@fortawesome/free-solid-svg-icons";

export const sidebarLinks = [
  { id: 1, label: "Dashboard", path: "/dashboard", icon: faChartPie },
  { id: 2, label: "Website Setup", path: "/dashboard/website", icon: faGlobe },
  {
    id: 3,
    label: "Layout & Inventory",
    path: "/dashboard/inventory",
    icon: faMapLocationDot,
  },
  {
    id: 4,
    label: "Plot Allocations",
    path: "/dashboard/plots",
    icon: faFileLines,
  },
  {
    id: 5,
    label: "Finance & Payments",
    path: "/dashboard/finance",
    icon: faMoneyBillWave,
  },
  {
    id: 6,
    label: "Maintenance",
    path: "/dashboard/maintenance",
    icon: faScrewdriverWrench,
  },
  {
    id: 7,
    label: "Resident Directory",
    path: "/dashboard/residents",
    icon: faUsers,
  },
  {
    id: 8,
    label: "Settings & Access",
    path: "/dashboard/settings",
    icon: faGear,
  },
];
