import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import EventsList from "./pages/EventsList";
import EventAdd from "./pages/EventAdd";
import EventDetails from "./pages/EventDetails";
import EventEdit from "./pages/EventEdit";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./App.css";

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isUser, setIsUser] = useState(false);

  // при reload – читај од localStorage
  useEffect(() => {
    if (localStorage.getItem("isAdmin") === "true") {
      setIsAdmin(true);
    }
    if (localStorage.getItem("isUser") === "true") {
      setIsUser(true);
    }
  }, []);

  function handleLogin(role) {
    if (role === "admin") {
      setIsAdmin(true);
      setIsUser(false);
      localStorage.setItem("isAdmin", "true");
      localStorage.removeItem("isUser");
    } else if (role === "user") {
      setIsUser(true);
      setIsAdmin(false);
      localStorage.setItem("isUser", "true");
      localStorage.removeItem("isAdmin");
    }
  }

  function handleLogout() {
    setIsAdmin(false);
    setIsUser(false);
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("isUser");
  }

  const loggedIn = isAdmin || isUser;

  return (
    <Router>
      <div className="app-shell">
        <header className="navbar">
          <div className="navbar-left">
            <div className="navbar-logo">EH</div>
            <div className="navbar-title">EventHub</div>
          </div>

          <nav className="nav-links">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                "nav-link" + (isActive ? " nav-link-active" : "")
              }
            >
              Почетна
            </NavLink>

            <NavLink
              to="/events"
              className={({ isActive }) =>
                "nav-link" + (isActive ? " nav-link-active" : "")
              }
            >
              Настани
            </NavLink>

            {isAdmin && (
              <NavLink
                to="/events/add"
                className={({ isActive }) =>
                  "nav-link" + (isActive ? " nav-link-active" : "")
                }
              >
                Додај настан
              </NavLink>
            )}

            {!loggedIn && (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    "nav-link" + (isActive ? " nav-link-active" : "")
                  }
                >
                  Најава
                </NavLink>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    "nav-link" + (isActive ? " nav-link-active" : "")
                  }
                >
                  Регистрација
                </NavLink>
              </>
            )}

            {loggedIn && (
              <button className="nav-link btn-ghost" onClick={handleLogout}>
                Одјава
              </button>
            )}
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<EventsList />} />
            <Route path="/events/add" element={<EventAdd isAdmin={isAdmin} />} />
            <Route
              path="/events/:id"
              element={<EventDetails isAdmin={isAdmin} />}
            />
            <Route
              path="/events/:id/edit"
              element={<EventEdit isAdmin={isAdmin} />}
            />
            <Route
              path="/login"
              element={<Login onLogin={handleLogin} isAdmin={isAdmin} isUser={isUser} />}
            />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>

        <footer className="footer">
          EventHub · Веб програмирање 2025
        </footer>
      </div>
    </Router>
  );
}

export default App;
