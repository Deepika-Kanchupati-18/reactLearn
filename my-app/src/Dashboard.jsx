import "./Dashboard.css";
import { useState, useEffect } from "react";
import EditProductModal from "./EditProductModal"; // ✅ since both are in src


function Dashboard() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: ""
  });
  const [editingProduct, setEditingProduct] = useState(null); // product being edited

  // Fetch products from Django API
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/products/");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add product
  const handleAddProduct = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/products/add/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newProduct.name,
          description: newProduct.description,
          price: parseFloat(newProduct.price),
          stock: parseInt(newProduct.stock)
        })
      });
      const data = await res.json();
      if (data.success) {
        fetchProducts();
        setNewProduct({ name: "", description: "", price: "", stock: "" });
      }
    } catch (err) {
      console.error("Add product error:", err);
    }
  };

  // Delete product
  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/products/delete/${id}/`, {
        method: "DELETE"
      });
      if (res.ok) {
        fetchProducts();
      }
    } catch (err) {
      console.error("Delete product error:", err);
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>My App</h2>
        <button className="logout-btn">Logout</button>
      </aside>

      {/* Main area */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <h1>Dashboard</h1>
        </header>

        {/* Body */}
        <div className="content">
          <p className="total-products">
            Total Products: {products.length}
          </p>

          {/* Add Product */}
          <div className="add-product">
            <input
              type="text"
              placeholder="Name"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            />
            <input
              type="text"
              placeholder="Description"
              value={newProduct.description}
              onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
            />
            <input
              type="number"
              placeholder="Price"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            />
            <input
              type="number"
              placeholder="Stock"
              value={newProduct.stock}
              onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
            />
            <button onClick={handleAddProduct}>Add</button>
          </div>

          {/* Table */}
          <div className="table-container">
            <table className="product-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.name}</td>
                    <td>{p.description}</td>
                    <td>${p.price}</td>
                    <td>{p.stock}</td>
                    <td>
                      <button onClick={() => setEditingProduct(p)}>Edit</button>
                      <button onClick={() => handleDeleteProduct(p.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editingProduct && (
        <EditProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onUpdated={fetchProducts}
        />
      )}
    </div>
  );
}

export default Dashboard;
