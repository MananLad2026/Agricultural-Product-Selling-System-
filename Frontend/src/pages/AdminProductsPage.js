import React, { useEffect, useState, useContext } from "react";
import api from "../api";
import { AuthContext } from "../contexts/AuthContext";
import "./AdminProductsPage.css";

const AdminProductsPage = () => {
  const { user, token } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  // ✅ Add form state (added category)
  const [addForm, setAddForm] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
  });
  const [addImageFile, setAddImageFile] = useState(null);
  const [addLoading, setAddLoading] = useState(false);

  // ✅ Edit form state (added category)
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
    image: "",
  });
  const [editImageFile, setEditImageFile] = useState(null);
  const [editLoading, setEditLoading] = useState(false);

  useEffect(() => {
    if (user?.isAdmin) {
      fetchProducts();
    }
  }, [user]);

  useEffect(() => {
    filterProducts();
  }, [products, searchTerm, selectedCategory]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    setFilteredProducts(filtered);
  };

  if (!user?.isAdmin) return <div>Not authorized</div>;

  const uploadImage = async (file) => {
    if (!file) return "";
    const formData = new FormData();
    formData.append("image", file);
    const res = await api.post("/products/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data.image;
  };

  // ✅ ADD PRODUCT
  const addProduct = async () => {
    if (!addForm.name || !addForm.price || !addForm.stock || !addForm.category) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      setAddLoading(true);
      let imagePath = "";
      if (addImageFile) imagePath = await uploadImage(addImageFile);

      const res = await api.post(
        "/products",
        { ...addForm, image: imagePath },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setProducts([...products, res.data]);
      setAddForm({ name: "", price: "", stock: "", category: "" });
      setAddImageFile(null);
      setShowAddModal(false);
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Error adding product. Please try again.");
    } finally {
      setAddLoading(false);
    }
  };

  // ✅ DELETE
  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await api.delete(`/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(products.filter((p) => p._id !== id));
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Error deleting product. Please try again.");
    }
  };

  // ✅ START EDIT
  const startEditing = (product) => {
    setEditingProduct(product._id);
    setEditForm({
      name: product.name,
      price: product.price,
      stock: product.stock,
      category: product.category || "",
      image: product.image,
    });
    setEditImageFile(null);
  };

  const cancelEditing = () => {
    setEditingProduct(null);
    setEditForm({
      name: "",
      price: "",
      stock: "",
      category: "",
      image: "",
    });
    setEditImageFile(null);
  };

  // ✅ UPDATE PRODUCT
  const updateProduct = async (id) => {
    if (!editForm.name || !editForm.price || !editForm.stock || !editForm.category) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      setEditLoading(true);
      let imagePath = editForm.image || "";
      if (editImageFile) imagePath = await uploadImage(editImageFile);

      const res = await api.put(
        `/products/${id}`,
        { ...editForm, image: imagePath },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setProducts(products.map((p) => (p._id === id ? res.data : p)));
      cancelEditing();
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Error updating product. Please try again.");
    } finally {
      setEditLoading(false);
    }
  };

  return (
    <div className="admin-products-page">
      {/* Header Section */}
      <div className="admin-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="page-title">🛍️ Product Management</h1>
            <p className="page-subtitle">Manage your agricultural products inventory</p>
          </div>
          <div className="header-right">
            <button
              className="add-product-btn"
              onClick={() => setShowAddModal(true)}
            >
              <span className="btn-icon">+</span>
              Add Product
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-info">
              <h3>{products.length}</h3>
              <p>Total Products</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🥕</div>
            <div className="stat-info">
              <h3>{products.filter(p => p.category === 'Vegetables').length}</h3>
              <p>Vegetables</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🍎</div>
            <div className="stat-info">
              <h3>{products.filter(p => p.category === 'Fruits').length}</h3>
              <p>Fruits</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🌾</div>
            <div className="stat-info">
              <h3>{products.filter(p => p.category === 'Grains').length}</h3>
              <p>Grains</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="filters-content">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          <div className="category-filter">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="category-select"
            >
              <option value="">All Categories</option>
              <option value="Vegetables">🥕 Vegetables</option>
              <option value="Fruits">🍎 Fruits</option>
              <option value="Grains">🌾 Grains</option>
              <option value="Fertilizer">🌱 Fertilizer</option>
              <option value="Agri Products">🚜 Agri Products</option>
            </select>
          </div>

          <div className="results-count">
            <span>{filteredProducts.length} products found</span>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="products-section">
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h3>No products found</h3>
            <p>Try adjusting your search or add some products to get started.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div key={product._id} className="product-card">
                <div className="product-image">
                  {product.image ? (
                    <img
                      src={`http://localhost:5000${product.image}`}
                      alt={product.name}
                      onError={(e) => {
                        e.target.src = '/placeholder-product.png';
                      }}
                    />
                  ) : (
                    <div className="no-image">
                      <span>📦</span>
                    </div>
                  )}
                </div>

                <div className="product-content">
                  {editingProduct === product._id ? (
                    <div className="edit-form">
                      <div className="form-group">
                        <input
                          type="text"
                          placeholder="Product Name"
                          value={editForm.name}
                          onChange={(e) =>
                            setEditForm({ ...editForm, name: e.target.value })
                          }
                          className="form-input"
                        />
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <input
                            type="number"
                            placeholder="Price"
                            value={editForm.price}
                            onChange={(e) =>
                              setEditForm({ ...editForm, price: e.target.value })
                            }
                            className="form-input"
                          />
                        </div>

                        <div className="form-group">
                          <input
                            type="number"
                            placeholder="Stock"
                            value={editForm.stock}
                            onChange={(e) =>
                              setEditForm({ ...editForm, stock: e.target.value })
                            }
                            className="form-input"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <select
                          value={editForm.category}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              category: e.target.value,
                            })
                          }
                          className="form-select"
                        >
                          <option value="">Select Category</option>
                          <option value="Vegetables">🥕 Vegetables</option>
                          <option value="Fruits">🍎 Fruits</option>
                          <option value="Grains">🌾 Grains</option>
                          <option value="Fertilizer">🌱 Fertilizer</option>
                          <option value="Agri Products">🚜 Agri Products</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            setEditImageFile(e.target.files[0])
                          }
                          className="form-file"
                        />
                      </div>

                      <div className="edit-actions">
                        <button
                          className="save-btn"
                          onClick={() => updateProduct(product._id)}
                          disabled={editLoading}
                        >
                          {editLoading ? "Saving..." : "Save Changes"}
                        </button>
                        <button
                          className="cancel-btn"
                          onClick={cancelEditing}
                          disabled={editLoading}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="product-header">
                        <h3 className="product-name">{product.name}</h3>
                        <span className="product-category">{product.category}</span>
                      </div>

                      <div className="product-details">
                        <div className="detail-item">
                          <span className="detail-label">Price:</span>
                          <span className="detail-value">₹{product.price}</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Stock:</span>
                          <span className={`detail-value ${product.stock < 10 ? 'low-stock' : ''}`}>
                            {product.stock} units
                          </span>
                        </div>
                      </div>

                      <div className="product-actions">
                        <button
                          className="edit-btn"
                          onClick={() => startEditing(product)}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => deleteProduct(product._id)}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Product</h2>
              <button
                className="close-btn"
                onClick={() => setShowAddModal(false)}
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Product Name *</label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  value={addForm.name}
                  onChange={(e) =>
                    setAddForm({ ...addForm, name: e.target.value })
                  }
                  className="form-input"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Price *</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={addForm.price}
                    onChange={(e) =>
                      setAddForm({ ...addForm, price: e.target.value })
                    }
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Stock Quantity *</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={addForm.stock}
                    onChange={(e) =>
                      setAddForm({ ...addForm, stock: e.target.value })
                    }
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Category *</label>
                <select
                  value={addForm.category}
                  onChange={(e) =>
                    setAddForm({ ...addForm, category: e.target.value })
                  }
                  className="form-select"
                >
                  <option value="">Select Category</option>
                  <option value="Vegetables">🥕 Vegetables</option>
                  <option value="Fruits">🍎 Fruits</option>
                  <option value="Grains">🌾 Grains</option>
                  <option value="Fertilizer">🌱 Fertilizer</option>
                  <option value="Agri Products">🚜 Agri Products</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Product Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setAddImageFile(e.target.files[0])}
                  className="form-file"
                />
                {addImageFile && (
                  <div className="file-preview">
                    <span>📎 {addImageFile.name}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="cancel-btn"
                onClick={() => setShowAddModal(false)}
                disabled={addLoading}
              >
                Cancel
              </button>
              <button
                className="add-btn"
                onClick={addProduct}
                disabled={addLoading}
              >
                {addLoading ? "Adding..." : "Add Product"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProductsPage;
