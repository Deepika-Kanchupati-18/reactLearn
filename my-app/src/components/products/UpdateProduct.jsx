import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../../Dashboard.css";

function UpdateProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: ""
  });

  useEffect(() => {
    // Fetch product data to pre-fill the form
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/products/${id}/`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error("Fetch product error:", err);
      }
    };
    fetchProduct();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleUpdateProduct = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/products/update/${id}/`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: product.name,
          description: product.description,
          price: parseFloat(product.price),
          stock: parseInt(product.stock)
        })
      });
      const data = await res.json();
      if (data.success) {
        alert("Product updated successfully!");
        navigate("/products");
      } else {
        alert("Failed to update product");
      }
    } catch (err) {
      console.error("Update product error:", err);
    }
  };

  return (
    // We apply the same centering classes here
    <div className="product-form-container">
      <div className="add-product">
        <h2>Update Product</h2>
        <input type="text" name="name" placeholder="Name" value={product.name || ''} onChange={handleInputChange} />
        <input type="text" name="description" placeholder="Description" value={product.description || ''} onChange={handleInputChange} />
        <input type="number" name="price" placeholder="Price" value={product.price || ''} onChange={handleInputChange} />
        <input type="number" name="stock" placeholder="Stock" value={product.stock || ''} onChange={handleInputChange} />
        <button onClick={handleUpdateProduct}>Update Product</button>
      </div>
    </div>
  );
}

export default UpdateProduct;
