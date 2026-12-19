import React, { useState } from "react";
import {
  Wallet,
  LayoutDashboard,
  Target,
  TrendingUp,
  ShieldCheck,
  Bell,
  Menu,
  X,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Activity,
} from "lucide-react";

import PayPlan from "./PayPlan";
import FutureLens from "./FutureLens";
import SafeRetry from "./safeRetry";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const openPage = (newPage) => {
    setPage(newPage);
    setSidebarOpen(false);
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "payplan", label: "PayPlan", icon: Target },
    { id: "futurelens", label: "FutureLens", icon: TrendingUp },
    { id: "saferetry", label: "SafeRetry", icon: ShieldCheck },
  ];

  return (
    <div className="app-container">
      <aside className={`sidebar ${sidebarOpen ? "" : "closed"}`}>
        <div className="logo">
          <div className="logo-icon">
            <Wallet size={25} />
          </div>
          <span>PAYGUARD <b>AI</b></span>
          <button className="close-menu" onClick={() => setSidebarOpen(false)}>
            <X />
          </button>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${page === item.id ? "active" : ""}`}
                onClick={() => openPage(item.id)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <ShieldCheck size={22} />
          <div>
            <strong>PAYGUARD AI</strong>
            <small>Smart Finance Companion</small>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu />
          </button>

          <div>
            <h2>
              {page === "dashboard" && "Dashboard"}
              {page === "payplan" && "PayPlan"}
              {page === "futurelens" && "FutureLens"}
              {page === "saferetry" && "SafeRetry"}
            </h2>
            <p>Welcome to your smart financial workspace</p>
          </div>

          <div className="topbar-right">
            <Bell size={21} />
            <div className="avatar">P</div>
          </div>
        </header>

        {page === "dashboard" && (
          <section className="content">
            <div className="welcome-section">
              <div>
                <span className="welcome-tag">
                  <Sparkles size={15} /> SMART FINANCE
                </span>
                <h1>Welcome to PAYGUARD AI</h1>
                <p>Manage your money. Plan your future. Stay financially secure.</p>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <span>Monthly Income</span>
                  <div className="stat-icon blue"><Wallet /></div>
                </div>
                <h2>₹25,000</h2>
                <p className="positive"><ArrowUpRight size={16} /> Income overview</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Total Expenses</span>
                  <div className="stat-icon orange"><ArrowUpRight /></div>
                </div>
                <h2>₹12,000</h2>
                <p className="negative"><ArrowDownRight size={16} /> Expense overview</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Available Balance</span>
                  <div className="stat-icon green"><TrendingUp /></div>
                </div>
                <h2>₹13,000</h2>
                <p className="positive"><Activity size={16} /> Current balance</p>
              </div>
            </div>

            <h2 className="section-title">Smart Financial Tools</h2>

            <div className="tools-grid">
              <button className="tool-card" onClick={() => openPage("payplan")}>
                <div className="tool-icon blue"><Target /></div>
                <h3>PayPlan</h3>
                <p>Plan your monthly budget and savings.</p>
                <span>Explore tool →</span>
              </button>

              <button className="tool-card" onClick={() => openPage("futurelens")}>
                <div className="tool-icon purple"><TrendingUp /></div>
                <h3>FutureLens</h3>
                <p>Estimate your future financial balance.</p>
                <span>Explore tool →</span>
              </button>

              <button className="tool-card" onClick={() => openPage("saferetry")}>
                <div className="tool-icon green"><ShieldCheck /></div>
                <h3>SafeRetry</h3>
                <p>Check a simulated payment status.</p>
                <span>Explore tool →</span>
              </button>
            </div>

            <div className="activity-card">
              <h2>Recent Activity</h2>
              <div className="activity-row">
                <span className="activity-symbol green">↓</span>
                <div>
                  <strong>Monthly Income</strong>
                  <small>Sample income entry</small>
                </div>
                <b className="positive">+₹25,000</b>
              </div>
              <div className="activity-row">
                <span className="activity-symbol orange">↑</span>
                <div>
                  <strong>Monthly Expenses</strong>
                  <small>Sample expense entry</small>
                </div>
                <b className="negative">-₹12,000</b>
              </div>
            </div>
          </section>
        )}

        {page === "payplan" && (
          <section className="content">
            <PayPlan />
          </section>
        )}

        {page === "futurelens" && (
          <section className="content">
            <FutureLens />
          </section>
        )}

        {page === "saferetry" && (
          <section className="content">
            <SafeRetry />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;