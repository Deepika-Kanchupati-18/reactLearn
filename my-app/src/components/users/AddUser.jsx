import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../Dashboard.css"; // We will add the styling here

function AddUser() {
  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    email: "" // Added new email field to the state
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser({ ...newUser, [name]: value });
  };

  const handleAddUser = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/users/add/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: newUser.username,
          password: newUser.password,
          email: newUser.email // Included the email field in the request body
        })
      });
      const data = await res.json();
      if (data.success) {
        alert("User added successfully!");
        navigate("/users");
      } else {
        alert("Failed to add user");
      }
    } catch (err) {
      console.error("Add user error:", err);
    }
  };

  return (
    // Wrap the user form with the same classes used for the product form
    <div className="product-form-container">
      {/* This div will now be the small, centered box */}
      <div className="add-product">
        <h2>Add a New User</h2>
        <input type="text" name="username" placeholder="Username" value={newUser.username} onChange={handleInputChange} />
        <input type="password" name="password" placeholder="Password" value={newUser.password} onChange={handleInputChange} />
        <input type="email" name="email" placeholder="Email" value={newUser.email} onChange={handleInputChange} /> {/* Added new email input field */}
        <button onClick={handleAddUser}>Add User</button>
      </div>
    </div>
  );
}

export default AddUser;
