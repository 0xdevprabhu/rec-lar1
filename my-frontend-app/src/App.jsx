import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About"; // இதை மேல சேருங்க
import Contact from "./pages/Contact"; // இதை மேல சேருங்க

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute"; // புதுசா சேர்த்தது!

const AppLayout = () => {
  const location = useLocation();
  const hideNavAndFooter =
    location.pathname === "/login" || location.pathname === "/register";

  // டோக்கன் இருக்கான்னு மெயின் பேஜ்லயே செக் பண்றோம்
  const token = localStorage.getItem("auth_token");

  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      {!hideNavAndFooter && <Navbar />}

      <main
        className="main-content-area"
        style={{
          flex: 1,
          paddingTop: hideNavAndFooter ? "0px" : "70px",
        }}
      >
        <Routes>
          {/* 1. Home Page Logic */}
          <Route
            path="/"
            element={token ? <Home /> : <Navigate to="/login" replace />}
          />

          {/* 2. Login & Register (GuestRoute) */}
          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />
          <Route
            path="/register"
            element={
              <GuestRoute>
                <Register />
              </GuestRoute>
            }
          />

          {/* 3. Dashboard (ProtectedRoute) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* 4. About Page - Ippo ithuvum Protected! 🛡️ */}
          <Route
            path="/about"
            element={
              <ProtectedRoute>
                <About />
              </ProtectedRoute>
            }
          />

          {/* 5. Contact Page - Ippo ithuvum Protected! 🛡️ */}
          <Route
            path="/contact"
            element={
              <ProtectedRoute>
                <Contact />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      {!hideNavAndFooter && <Footer />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
