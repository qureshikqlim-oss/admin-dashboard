import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Dashboard from "./Dashboard";
import DataTable from "./DataTable";
import SalesChart from "./SalesChart";
import Settings from "./Settings";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [adminName, setAdminName] = useState(
    localStorage.getItem("adminName") || "Admin"
  );
  const [compactTable, setCompactTable] = useState(false);

  function toggleDarkMode() {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("darkMode", next);
      return next;
    });
  }

  function handleAdminNameChange(newName) {
    const cleanName = newName.trim() || "Admin";
    setAdminName(cleanName);
    localStorage.setItem("adminName", cleanName);
  }

  return (
    <BrowserRouter>
      <div className={darkMode ? "app dark" : "app"}>
        <div className="layout">
          <Sidebar />
          <div className="main">
            <Navbar
              darkMode={darkMode}
              onToggleDarkMode={toggleDarkMode}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              adminName={adminName}
            />

            <Routes>
              <Route
                path="/"
                element={
                  <Dashboard
                    searchQuery={searchQuery}
                    compactTable={compactTable}
                  />
                }
              />
              <Route
                path="/users"
                element={
                  <DataTable
                    searchQuery={searchQuery}
                    compactTable={compactTable}
                  />
                }
              />
              <Route path="/sales" element={<SalesChart />} />
              <Route
                path="/settings"
                element={
                  <Settings
                    adminName={adminName}
                    onSaveAdminName={handleAdminNameChange}
                    darkMode={darkMode}
                    onToggleDarkMode={toggleDarkMode}
                    compactTable={compactTable}
                    onToggleCompactTable={() => setCompactTable((prev) => !prev)}
                  />
                }
              />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;