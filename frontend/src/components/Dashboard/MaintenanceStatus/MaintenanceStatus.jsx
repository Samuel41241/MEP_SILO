// MaintenanceStatus.jsx
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faScrewdriverWrench } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import style from "./MaintenanceStatus.module.css";

function MaintenanceStatus({ tickets = [], activeCount = 3 }) {
  return (
    <section className={style.card}>
      <header className={style.header}>
        <h3>Maintenance Status</h3>
        <span className={style.pill}>{activeCount} Active</span>
      </header>

      <div className={style.body}>
        {tickets.length === 0 ? (
          <FontAwesomeIcon
            icon={faScrewdriverWrench}
            className={style.watermark}
          />
        ) : (
          <ul className={style.list}>
            {tickets.map((t) => (
              <li key={t.id}>
                <strong>{t.title}</strong>
                <span>{t.status}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link to="/dashboard/maintenance" className={style.btn}>
        View All Maintenance Tickets
      </Link>
    </section>
  );
}

export default MaintenanceStatus;
