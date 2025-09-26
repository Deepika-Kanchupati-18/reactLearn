import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../Dashboard.css"; // We'll add the styling here

function UsersList() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/users/");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Fetch users error:", err);
      }
    };
    fetchUsers();
  }, []);

  const handleAddUser = () => {
    navigate("/add-user");
  };

  const handleDeleteUser = async (userId) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/users/delete/${userId}/`, {
        method: "DELETE",
      });
      if (res.ok) {
        // Filter out the deleted user from the state
        setUsers(users.filter((user) => user.id !== userId));
        alert("User deleted successfully!");
      } else {
        alert("Failed to delete user");
      }
    } catch (err) {
      console.error("Delete user error:", err);
    }
  };

  return (
    <div className="users-list-container">
      <h2 style={{ color: 'black', fontSize: '2rem' }}>Users List</h2>
      <button className="add-link" onClick={handleAddUser}>Add New User</button>
      <div className="table-container">
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Email</th>
              <th>Action</th> {/* Added a new column for actions */}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.username}</td>
                <td>{user.email || "N/A"}</td>
                <td>
                  <button 
                    className="delete-btn" 
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UsersList;
