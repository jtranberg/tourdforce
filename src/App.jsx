import { NavLink, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import Tour from "./pages/Tour.jsx";
import DaySheets from "./pages/DaySheets.jsx";
import Messaging from "./pages/Messaging.jsx";
import Merch from "./pages/Merch.jsx";
import Docs from "./pages/Docs.jsx";
import Inventory from "./pages/Inventory.jsx";
import Contracts from "./pages/Contracts.jsx";
import Surroundings from "./pages/Surroundings.jsx";
import Vehicles from "./pages/Vehicles.jsx";
import Fans from "./pages/Fans.jsx";

const nav = [
  { to: "/", label: "Overview", end: true },
  { to: "/tour", label: "Tour & Tickets" },
  { to: "/daysheets", label: "Day Sheets" },
  { to: "/messaging", label: "Messaging" },
  { to: "/merch", label: "Merch" },
  { to: "/docs", label: "Docs / Assets" },
  { to: "/inventory", label: "Inventory" },
  { to: "/contracts", label: "Contracts (Blockchain)" },
  { to: "/surroundings", label: "Surroundings (AI)" },
  { to: "/vehicles", label: "Vehicles / Rentals" },
  { to: "/fans", label: "Fans (One-Way)" },
];

export default function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">Touring OS</div>
        <nav className="nav">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                "nav-link" + (isActive ? " nav-link--active" : "")
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <h1 className="topbar-title">Band + Crew Command</h1>
          </div>
          <div className="topbar-right">
            <button className="btn btn-primary">New Note</button>
            <button className="btn">Quick Action</button>
          </div>
        </header>

        <section className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tour" element={<Tour />} />
            <Route path="/daysheets" element={<DaySheets />} />
            <Route path="/messaging" element={<Messaging />} />
            <Route path="/merch" element={<Merch />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/contracts" element={<Contracts />} />
            <Route path="/surroundings" element={<Surroundings />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/fans" element={<Fans />} />
          </Routes>
        </section>
      </main>
    </div>
  );
}
