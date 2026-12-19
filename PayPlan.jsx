import React, { useState } from "react";
import { Target, Wallet, PiggyBank, Calculator } from "lucide-react";

function PayPlan() {
  const [income, setIncome] = useState("25000");
  const [expenses, setExpenses] = useState("12000");
  const [savings, setSavings] = useState("3000");
  const [calculated, setCalculated] = useState(false);

  const remaining =
    Number(income || 0) -
    Number(expenses || 0) -
    Number(savings || 0);

  const money = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="feature-page">
      <div className="feature-heading">
        <div className="tool-icon blue"><Target size={28} /></div>
        <div>
          <h1>PayPlan</h1>
          <p>Build a smarter monthly budget and manage your savings.</p>
        </div>
      </div>

      <div className="calculator-card">
        <h2><Calculator size={21} /> Monthly Budget Planner</h2>

        <label>Monthly Income (₹)</label>
        <input
          type="number"
          min="0"
          value={income}
          onChange={(e) => {
            setIncome(e.target.value);
            setCalculated(false);
          }}
        />

        <label>Monthly Expenses (₹)</label>
        <input
          type="number"
          min="0"
          value={expenses}
          onChange={(e) => {
            setExpenses(e.target.value);
            setCalculated(false);
          }}
        />

        <label>Planned Savings (₹)</label>
        <input
          type="number"
          min="0"
          value={savings}
          onChange={(e) => {
            setSavings(e.target.value);
            setCalculated(false);
          }}
        />

        <button
          className="primary-button"
          onClick={() => setCalculated(true)}
        >
          Calculate My Budget
        </button>

        {calculated && (
          <div className="budget-result">
            <h3>Your Monthly Budget Result</h3>

            <div className="result-row">
              <span>Monthly Income</span>
              <strong>{money(Number(income || 0))}</strong>
            </div>

            <div className="result-row">
              <span>Total Expenses</span>
              <strong>{money(Number(expenses || 0))}</strong>
            </div>

            <div className="result-row">
              <span>Planned Savings</span>
              <strong>{money(Number(savings || 0))}</strong>
            </div>

            <div className="result-row final-result">
              <span>Remaining Balance</span>
              <strong>{money(remaining)}</strong>
            </div>

            <p>
              {remaining < 0
                ? "Your planned expenses and savings exceed your income."
                : "Your budget calculation is complete."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PayPlan;