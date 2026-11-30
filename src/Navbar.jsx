function Navbar({
  darkMode,
  onToggleDarkMode,
  searchQuery,
  onSearchChange,
  adminName,
}) {
  const initial = adminName.charAt(0).toUpperCase() || "A";

  function handleSearchSubmit(e) {
    e.preventDefault();
    onSearchChange(searchQuery.trim());
  }

  return (
    <div className="navbar">
      <h2>Dashboard</h2>

      <form className="search-box" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
        <button type="submit">Search</button>
      </form>

      <div className="profile">
        <button type="button" onClick={onToggleDarkMode}>
          {darkMode ? "Light" : "Dark"}
        </button>
        <span>{adminName}</span>
        <div className="avatar">{initial}</div>
      </div>
    </div>
  );
}

export default Navbar;