import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../Dashboard.css"; // This is where the new styles are located

function AddProduct() {
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: ""
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct({ ...newProduct, [name]: value });
  };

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
        alert("Product added successfully!");
        navigate("/products");
      } else {
        alert("Failed to add product");
      }
    } catch (err) {
      console.error("Add product error:", err);
    }
  };

  return (
    // The main container for the dashboard content
    // We are adding the .product-form-container class to this outer div
    <div className="product-form-container">
      {/* The inner div representing the form box itself */}
      <div className="add-product">
        <h2>Add a New Product</h2>
        <input type="text" name="name" placeholder="Name" value={newProduct.name} onChange={handleInputChange} />
        <input type="text" name="description" placeholder="Description" value={newProduct.description} onChange={handleInputChange} />
        <input type="number" name="price" placeholder="Price" value={newProduct.price} onChange={handleInputChange} />
        <input type="number" name="stock" placeholder="Stock" value={newProduct.stock} onChange={handleInputChange} />
        <button onClick={handleAddProduct}>Add Product</button>
      </div>
    </div>
  );
}

export default AddProduct;
