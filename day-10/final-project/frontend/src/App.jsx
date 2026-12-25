
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Building2,
  ClipboardCheck,
  MessageSquareWarning,
  RefreshCw,
  Menu,
  Activity,
  CheckCircle,
  AlertTriangle,
  Clock
} from "lucide-react";

import Facilities from "./pages/Facilities";
import Inspections from "./pages/Inspections";
import Complaints from "./pages/Complaints";

import { getDashboardStats } from "./services/api";
import "./App.css";

function App() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getDashboardStats();
      setStats(response.data.data);
    } catch (err) {
      setError("Unable to load dashboard data. Check your backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Facilities", icon: Building2 },
    { name: "Inspections", icon: ClipboardCheck },
    { name: "Complaints", icon: MessageSquareWarning }
  ];

  const facilities = stats?.facilities;
  const inspections = stats?.inspections;
  const complaints = stats?.complaints;

  const cards = [
    {
      title: "Total Facilities",
      value: facilities?.total_facilities ?? 0,
      icon: Building2,
      description: "Registered facilities"
    },
    {
      title: "Total Inspections",
      value: inspections?.total_inspections ?? 0,
      icon: ClipboardCheck,
      description: "Completed inspection records"
    },
    {
      title: "Average Cleanliness",
      value: facilities
        ? `${Number(facilities.average_cleanliness).toFixed(2)}/10`
        : "0/10",
      icon: Activity,
      description: "Overall cleanliness score"
    },
    {
      title: "Total Complaints",
      value: complaints?.total_complaints ?? 0,
      icon: MessageSquareWarning,
      description: "Reported complaints"
    }
  ];

  const goodFacilities = facilities
    ? Math.max(
        0,
        Number(facilities.total_facilities) -
        Number(facilities.poor_facilities) -
        2
      )
    : 0;

  return (
    <div className="app-container">

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <Building2 size={24} />
          </div>

          <div>
            <h2>FacilityPro</h2>
            <span>Management System</span>
          </div>
        </div>

        <p className="nav-heading">MAIN MENU</p>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <Activity size={18} />
          <div>
            <strong>System Status</strong>
            <span>Facility management active</span>
          </div>
        </div>

      </aside>

      <main className="main-content">

        <header className="topbar">

          <div className="topbar-left">

            <button
              className="menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu size={22} />
            </button>

            <div>
              <h1>{activePage}</h1>
              <p>Smart Facility Management System</p>
            </div>

          </div>

          <div className="profile">
            <div className="profile-avatar">A</div>

            <div>
              <strong>Administrator</strong>
              <span>Admin Panel</span>
            </div>
          </div>

        </header>

        {activePage === "Dashboard" && (
          <>
            <section className="welcome-section">

              <div>
                <h2>Welcome back, Administrator!</h2>
                <p>
                  Here's an overview of your facility management activities.
                </p>
              </div>

              <button className="refresh-button" onClick={fetchStats}>
                <RefreshCw size={17} />
                Refresh Data
              </button>

            </section>

            {loading ? (
              <div className="loading">
                Loading dashboard statistics...
              </div>
            ) : error ? (
              <div className="error-message">{error}</div>
            ) : (
              <>
                <section className="stats-grid">

                  {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                      <div className="stat-card" key={card.title}>
                        <div className="stat-top">
                          <div className="stat-icon">
                            <Icon size={22} />
                          </div>
                        </div>

                        <h3>{card.title}</h3>
                        <div className="stat-value">{card.value}</div>
                        <p>{card.description}</p>
                      </div>
                    );
                  })}

                </section>

                <section className="details-grid">

                  <div className="panel">

                    <div className="panel-heading">
                      <h2>Facility Overview</h2>
                      <Building2 size={20} />
                    </div>

                    <div className="overview-item">
                      <span>Good Facilities</span>
                      <strong>{goodFacilities}</strong>
                    </div>

                    <div className="overview-item">
                      <span>Average Status Facilities</span>
                      <strong>2</strong>
                    </div>

                    <div className="overview-item">
                      <span>Poor Facilities</span>
                      <strong>{facilities.poor_facilities}</strong>
                    </div>

                    <div className="overview-item">
                      <span>Average Cleanliness</span>
                      <strong>
                        {Number(facilities.average_cleanliness).toFixed(2)}/10
                      </strong>
                    </div>

                  </div>

                  <div className="panel">

                    <div className="panel-heading">
                      <h2>Complaint Summary</h2>
                      <MessageSquareWarning size={20} />
                    </div>

                    <div className="complaint-item">
                      <Clock size={19} />
                      <span>Pending Complaints</span>
                      <strong>{complaints.pending_complaints}</strong>
                    </div>

                    <div className="complaint-item">
                      <AlertTriangle size={19} />
                      <span>In Progress</span>
                      <strong>{complaints.in_progress_complaints}</strong>
                    </div>

                    <div className="complaint-item">
                      <CheckCircle size={19} />
                      <span>Resolved</span>
                      <strong>{complaints.resolved_complaints}</strong>
                    </div>

                  </div>

                </section>
              </>
            )}

          </>
        )}

        {activePage === "Facilities" && <Facilities />}

        {activePage === "Inspections" && <Inspections />}

        {activePage === "Complaints" && <Complaints />}

      </main>
    </div>
  );
}

export default App;
