const users = [
  {
    id: 1,
    name: "Rahul",
    email: "rahul@gmail.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Aman",
    email: "aman@gmail.com",
    role: "User",
    status: "Active",
  },
  {
    id: 3,
    name: "Rohit",
    email: "rohit@gmail.com",
    role: "User",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Vikas",
    email: "vikas@gmail.com",
    role: "Editor",
    status: "Active",
  },
];

function DataTable({ searchQuery = "", compactTable = false }) {
  const query = searchQuery.trim().toLowerCase();

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query)
  );

  return (
    <div className="table-container">
      <h3>Recent Users</h3>

      {filteredUsers.length === 0 ? (
        <p style={{ color: "#64748b", padding: "12px 0" }}>
          No users found for "{searchQuery}".
        </p>
      ) : (
        <table className={compactTable ? "compact-table" : ""}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DataTable;