import { Link } from "react-router-dom";
import style from "./RecentAllocations.module.css";
import { allocations } from "../../../mocks/allocations";

function RecentAllocations() {
  return (
    <section className={style.card}>
      <header className={style.header}>
        <div>
          <h3>Recent Plot Allocations</h3>
          <p>Latest subscribers and allocation processing status</p>
        </div>
        <Link to="/dashboard/plots">View All Allocations</Link>
      </header>

      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Plot ID / Street</th>
              <th>Subscriber</th>
              <th>Size</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {allocations.length === 0 ? (
              <tr>
                <td colSpan={4} className={style.empty}>
                  No allocations yet.
                </td>
              </tr>
            ) : (
              allocations.map((row) => (
                <tr key={row.id}>
                  <td>
                    <strong>{row.id}</strong>
                    <span>{row.street}</span>
                  </td>
                  <td>{row.subscriber}</td>
                  <td>{row.size}</td>
                  <td>
                    <span
                      className={`${style.badge} ${style[row.status.toLowerCase()]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentAllocations;
