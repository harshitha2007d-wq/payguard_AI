import React, { useState } from "react";
import {
  ShieldCheck,
  Search,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
} from "lucide-react";

function SafeRetry() {
  const [transactionId, setTransactionId] = useState("");
  const [status, setStatus] = useState("Pending");
  const [result, setResult] = useState(null);

  const checkPayment = () => {
    if (transactionId.trim() === "") {
      setResult({
        type: "EMPTY",
        message: "Please enter a transaction ID.",
      });
      return;
    }

    setResult({
      type: status,
      message: `Demo transaction ${transactionId.trim()} is marked ${status.toLowerCase()}.`,
    });
  };

  const resetForm = () => {
    setTransactionId("");
    setStatus("Pending");
    setResult(null);
  };

  return (
    <div style={styles.page}>

      <div style={styles.header}>
        <div style={styles.logo}>
          <ShieldCheck size={32} />
        </div>

        <div>
          <h1 style={styles.title}>SafeRetry</h1>
          <p style={styles.subtitle}>
            Smart Payment Status Checker
          </p>
        </div>
      </div>

      <div style={styles.card}>
        <h2 style={styles.heading}>Check Your Payment</h2>

        <p style={styles.description}>
          Check a simulated payment status before considering another payment.
        </p>

        <label style={styles.label}>
          Transaction ID
        </label>

        <input
          type="text"
          value={transactionId}
          onChange={(e) => setTransactionId(e.target.value)}
          placeholder="Example: TXN123456"
          style={styles.input}
        />

        <label style={styles.label}>
          Select Payment Status (Demo)
        </label>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={styles.input}
        >
          <option value="Success">Success</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
        </select>

        <button
          type="button"
          onClick={checkPayment}
          style={styles.button}
        >
          <Search size={18} />
          Check Payment Status
        </button>

        {result && (
          <div style={styles.result}>

            {result.type === "EMPTY" && (
              <>
                <AlertTriangle color="#f59e0b" size={32} />
                <h3>Transaction ID Required</h3>
                <p>{result.message}</p>
              </>
            )}

            {result.type === "Success" && (
              <>
                <CheckCircle color="#22c55e" size={32} />
                <h3>Payment Successful</h3>
                <p>{result.message}</p>
                <p>Do not pay again for the same transaction.</p>
              </>
            )}

            {result.type === "Pending" && (
              <>
                <Clock color="#f59e0b" size={32} />
                <h3>Payment Pending</h3>
                <p>{result.message}</p>
                <p>Check your official payment app or bank before considering another payment.</p>
              </>
            )}

            {result.type === "Failed" && (
              <>
                <XCircle color="#ef4444" size={32} />
                <h3>Payment Failed</h3>
                <p>{result.message}</p>
                <p>Verify the status with your official payment app or bank before paying again.</p>
              </>
            )}

          </div>
        )}

        <button
          type="button"
          onClick={resetForm}
          style={styles.resetButton}
        >
          Clear
        </button>
      </div>

      <div style={styles.warning}>
        <AlertTriangle size={22} />
        <p>
          Demo only. This tool does not connect to real banks,
          UPI apps, or payment gateways. All statuses are simulated.
        </p>
      </div>

    </div>
  );
}

const styles = {
  page: {
    width: "100%",
    maxWidth: "850px",
    margin: "0 auto",
    padding: "25px",
    boxSizing: "border-box",
    color: "#f8fafc",
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "30px",
  },

  logo: {
    background: "rgba(34, 211, 238, 0.15)",
    color: "#22d3ee",
    padding: "15px",
    borderRadius: "14px",
  },

  title: {
    margin: 0,
    fontSize: "28px",
  },

  subtitle: {
    color: "#94a3b8",
    margin: "7px 0 0",
  },

  card: {
    background: "#111c30",
    border: "1px solid #26364d",
    borderRadius: "18px",
    padding: "28px",
  },

  heading: {
    marginTop: 0,
    fontSize: "22px",
  },

  description: {
    color: "#94a3b8",
    lineHeight: 1.6,
  },

  label: {
    display: "block",
    marginTop: "22px",
    marginBottom: "10px",
    color: "#cbd5e1",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px",
    borderRadius: "9px",
    border: "1px solid #334155",
    background: "#0b1425",
    color: "#ffffff",
    fontSize: "15px",
  },

  button: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    width: "100%",
    padding: "14px",
    marginTop: "25px",
    border: "none",
    borderRadius: "9px",
    background: "#06b6d4",
    color: "#071421",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  result: {
    marginTop: "25px",
    padding: "22px",
    borderRadius: "12px",
    background: "#0b1425",
    border: "1px solid #334155",
    lineHeight: 1.6,
  },

  resetButton: {
    marginTop: "18px",
    padding: "10px 20px",
    border: "1px solid #475569",
    borderRadius: "8px",
    background: "transparent",
    color: "#cbd5e1",
    cursor: "pointer",
  },

  warning: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    marginTop: "22px",
    color: "#fbbf24",
    lineHeight: 1.6,
  },
};

export default SafeRetry;