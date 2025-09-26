import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import LoginPage from "./LoginPage";
import Dashboard from "./Dashboard";

// Wrapper for Dashboard that handles logout
function DashboardWrapper() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // clear auth/session if needed
    // localStorage.removeItem("token");
    navigate("/"); // redirect to login
  };

  return <Dashboard onLogout={handleLogout} />;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Login page route */}
        <Route path="/" element={<LoginPage />} />

        {/* Dashboard route (wrapped with logout logic) */}
        <Route path="/dashboard" element={<DashboardWrapper />} />
      </Routes>
    </Router>
  );
}

export default App;
