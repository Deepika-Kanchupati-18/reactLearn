import { useState, useEffect } from "react";
import "../../Dashboard.css";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/products/");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };
  const fetchUsers = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/users/");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };
  useEffect(() => {
    fetchProducts();
    fetchUsers();
  }, []);
  return (
    <div className="dashboard-container">
      <h2 className="page-title">Dashboard Overview</h2>
      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Products</h3>
          <p className="stat">{products.length}</p>
        </div>
        <div className="card">
          <h3>Total Users</h3>
          <p className="stat">{users.length}</p>
        </div>
        <div className="card">
          <h3>Total Stock</h3>
          <p className="stat">{products.reduce((total, p) => total + p.stock, 0)}</p>
        </div>
      </div>
    </div>
  );
}
export default Dashboard;