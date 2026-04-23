import React, { useEffect, useState } from "react";

function UserListPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetching from your backend API
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="list-container">
      <h2>📋 Registered Database Entries</h2>
      {loading ? (
        <p>Loading princesses...</p>
      ) : (
        <ul className="user-list">
          {users.map((user) => (
            <li key={user.id} className="user-item">
              <strong>{user.name}</strong> — {user.email}
            </li>
          ))}
        </ul>
      )}
      {users.length === 0 && !loading && <p>The database is currently empty!</p>}
    </div>
  );
}

export default UserListPage;