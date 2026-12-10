// QuickActions.jsx
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileLines,
  faBullhorn,
  faCalendarCheck,
  faFileArrowDown,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import style from "./QuickActions.module.css";

const actions = [
  { id: 1, label: "Upload Title Deed (C of O)", icon: faFileLines },
  { id: 2, label: "Broadcast Notice to Residents", icon: faBullhorn },
  { id: 3, label: "Schedule Site Inspection", icon: faCalendarCheck },
  { id: 4, label: "Export Financial Report (CSV)", icon: faFileArrowDown },
];

function QuickActions({ onAction }) {
  return (
    <section className={style.card}>
      <h3>Quick Actions</h3>

      <ul className={style.list}>
        {actions.map((a) => (
          <li key={a.id}>
            <button type="button" onClick={() => onAction?.(a.id)}>
              <FontAwesomeIcon icon={a.icon} className={style.icon} />
              <span>{a.label}</span>
              <FontAwesomeIcon
                icon={faChevronRight}
                className={style.chevron}
              />
            </button>
          </li>
        ))}
      </ul>

      <p className={style.footer}>
        Need custom automation? <a href="#api-docs">View API docs</a>
      </p>
    </section>
  );
}

export default QuickActions;
