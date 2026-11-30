import { useState } from "react";

function Settings({
  adminName,
  onSaveAdminName,
  darkMode,
  onToggleDarkMode,
  compactTable,
  onToggleCompactTable,
}) {
  const [nameInput, setNameInput] = useState(adminName);
  const [savedMsg, setSavedMsg] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    onSaveAdminName(nameInput);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2000);
  }

  return (
    <div className="dashboard">
      <h2>Settings</h2>

      <div className="settings-card">
        <form onSubmit={handleSubmit} className="settings-form">
          <div className="settings-row">
            <label htmlFor="adminName">Admin Display Name</label>
            <input
              id="adminName"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
            <button type="submit">Save</button>
          </div>
          {savedMsg && <p className="saved-text">Saved!</p>}
        </form>

        <div className="settings-row">
          <div>
            <strong>Dark Theme</strong>
            <p className="settings-desc">Switch between light and dark mode</p>
          </div>
          <button type="button" onClick={onToggleDarkMode}>
            {darkMode ? "Disable Dark" : "Enable Dark"}
          </button>
        </div>

        <div className="settings-row">
          <div>
            <strong>Compact Table Rows</strong>
            <p className="settings-desc">Reduce row padding in user table</p>
          </div>
          <button type="button" onClick={onToggleCompactTable}>
            {compactTable ? "Normal Rows" : "Compact Rows"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;