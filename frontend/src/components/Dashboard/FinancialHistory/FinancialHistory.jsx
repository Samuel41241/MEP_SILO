// FinancialHistory.jsx
import style from "./FinancialHistory.module.css";
import { transactions } from "../../../mocks/transactions";

function FinancialHistory() {
  return (
    <section className={style.card}>
      <header className={style.header}>
        <div>
          <h3>Financial Transaction History</h3>
          <p>
            Recent incoming subscriptions and outgoing infrastructure expenses
          </p>
        </div>
        <span className={style.pill}>Live Feed</span>
      </header>

      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Reference ID</th>
              <th>Description / Payer</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={5} className={style.empty}>
                  No transactions yet.
                </td>
              </tr>
            ) : (
              transactions.map((t) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.description}</td>
                  <td>{t.category}</td>
                  <td>{t.amount}</td>
                  <td>
                    <span
                      className={`${style.badge} ${style[t.type.toLowerCase()]}`}
                    >
                      {t.type}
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

export default FinancialHistory;
