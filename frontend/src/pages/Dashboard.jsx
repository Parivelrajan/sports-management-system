import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUser(res.data.user);

      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="dashboard">

      <div className="navbar">
        <h2>🏆 Sports Management System</h2>

        <button
          style={{ width: "120px" }}
          onClick={logout}
        >
          Logout
        </button>
      </div>

      <div className="welcome">
        <h1>Game On! Welcome to Your Sports Hub</h1>

        <p>
          Manage your sports ecosystem from one place
        </p>
      </div>

      <div className="cards">

        <div className="feature-card">
          <h2>⚽ Teams</h2>
          <p>Create and manage teams</p>
        </div>

        <div className="feature-card">
          <h2>🏃 Players</h2>
          <p>Add and organize players</p>
        </div>

        <div className="feature-card">
          <h2>🏆 Tournaments</h2>
          <p>Manage tournaments</p>
        </div>

        <div className="feature-card">
          <h2>📅 Matches</h2>
          <p>Schedule upcoming matches</p>
        </div>

        <div className="feature-card">
          <h2>📊 Analytics</h2>
          <p>View reports and statistics</p>
        </div>

        <div className="feature-card">
          <h2>👤 Profile</h2>
          <p>Manage your account</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;