// StatsRow.jsx
import style from "./StatsRow.module.css";
import { dashboardStats } from "../../../mocks/dashboardStats";

const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

function StatsRow() {
  return (
    <section className={style.row}>
      {dashboardStats.map((stat) => (
        <div key={stat.id} className={style.card}>
          <p>{stat.label}</p>
          <strong>
            {stat.isMoney ? naira.format(stat.value) : stat.value}
          </strong>
        </div>
      ))}
    </section>
  );
}

export default StatsRow;
