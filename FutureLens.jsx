import React, { useState } from "react";
import { TrendingUp, CalendarDays, Sparkles } from "lucide-react";

function FutureLens() {
  const [balance, setBalance] = useState("25000");
  const [expense, setExpense] = useState("5000");
  const [monthlySavings, setMonthlySavings] = useState("2000");
  const [months, setMonths] = useState("6");
  const [result, setResult] = useState(null);

  const money = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  const calculateFuture = () => {
    const current = Number(balance);
    const planned = Number(expense);
    const savings = Number(monthlySavings);
    const duration = Number(months);

    if (
      !Number.isFinite(current) ||
      !Number.isFinite(planned) ||
      !Number.isFinite(savings) ||
      !Number.isFinite(duration) ||
      current < 0 ||
      planned < 0 ||
      savings < 0 ||
      duration < 1
    ) {
      setResult({ error: "Please enter valid non-negative amounts and at least 1 month." });
      return;
    }

    const future = current - planned + savings * duration;
    setResult({ future });
  };

  return (
    <div className="feature-page">
      <div className="feature-heading">
        <div className="tool-icon purple">
          <TrendingUp size={28} />
        </div>
        <div>
          <h1>FutureLens</h1>
          <p>Estimate how your balance may change over time.</p>
        </div>
      </div>

      <div className="calculator-card">
        <h2><Sparkles size={21} /> Future Balance Estimator</h2>

        <label>Current Balance (₹)</label>
        <input
          type="number"
          min="0"
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
        />

        <label>Planned Expense (₹)</label>
        <input
          type="number"
          min="0"
          value={expense}
          onChange={(e) => setExpense(e.target.value)}
        />

        <label>Monthly Savings (₹)</label>
        <input
          type="number"
          min="0"
          value={monthlySavings}
          onChange={(e) => setMonthlySavings(e.target.value)}
        />

        <label>Duration (Months)</label>
        <input
          type="number"
          min="1"
          value={months}
          onChange={(e) => setMonths(e.target.value)}
        />

        <button className="primary-button" onClick={calculateFuture}>
          <CalendarDays size={18} /> Estimate Future Balance
        </button>

        {result !== null && (
          <div className="budget-result">
            {result.error ? (
              <p>{result.error}</p>
            ) : (
              <>
                <h3>Estimated Future Balance</h3>
                <div className="future-amount">
                  {money(result.future)}
                </div>
                <p>
                  This estimate assumes the same monthly savings
                  throughout the selected period.
                </p>
              </>
            )}
          </div>
        )}

        <p className="demo-note">
          Demo estimate only. This is not an AI prediction or a guarantee
          of future financial results.
        </p>
      </div>
    </div>
  );
}

export default FutureLens;