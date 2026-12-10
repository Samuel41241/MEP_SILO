// DashboardTopBar.jsx
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell } from "@fortawesome/free-regular-svg-icons";
import style from "./DashboardTopBar.module.css";

function DashboardTopBar({
  title = "Estate Overview Dashboard",
  subtitle = "Greenwood Phase 1 & 2 • Live Management Console",
  hasNotifications = true,
}) {
  return (
    <header className={style.bar}>
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <button type="button" className={style.bell} aria-label="Notifications">
        <FontAwesomeIcon icon={faBell} />
        {hasNotifications && <span className={style.dot} />}
      </button>
    </header>
  );
}

export default DashboardTopBar;
