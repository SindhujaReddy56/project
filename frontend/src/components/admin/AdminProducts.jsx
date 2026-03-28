import { useState, useEffect } from "react";
import axios from "axios";
import "./AdminProducts.css";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [activeTab, setActiveTab] = useState("browse"); // "browse" | "add"
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState({ type: "", msg: "" });
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  const showFeedback = (type, msg) => {
    setFeedback({ type, msg });
    setTimeout(() => setFeedback({ type: "", msg: "" }), 3000);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!name || !price || !image) {
      showFeedback("error", "Please fill in all required fields.");
      return;
    }
    try {
      const res = await axios.post("http://localhost:5000/api/products/add", {
        name,
        price,
        image,
        description,
        adminId: localStorage.getItem("adminId"),
      });
      setProducts([
        ...products,
        { name, price, image, description, _id: Date.now().toString() },
      ]);
      setName(""); setPrice(""); setImage(""); setDescription("");
      showFeedback("success", res.data.message || "Product added successfully!");
      setActiveTab("browse");
    } catch (err) {
      showFeedback("error", "Failed to add product.");
    }
  };

  const handleDeleteProduct = async (id) => {
    setDeletingId(id);
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
      showFeedback("success", "Product removed successfully.");
    } catch (err) {
      showFeedback("error", "Failed to delete product.");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-root">

      {/* ── SIDEBAR ── */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          Fit<span>Frame</span>
        </div>
        <div className="sidebar-label">Admin Panel</div>

        <nav className="sidebar-nav">
          <button
            className={`sidebar-item ${activeTab === "browse" ? "active" : ""}`}
            onClick={() => setActiveTab("browse")}
          >
            <span className="sidebar-icon">👓</span>
            Browse Glasses
          </button>
          <button
            className={`sidebar-item ${activeTab === "add" ? "active" : ""}`}
            onClick={() => setActiveTab("add")}
          >
            <span className="sidebar-icon">＋</span>
            Add Glass
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-stat">
            <span className="stat-num">{products.length}</span>
            <span className="stat-lbl">Total Products</span>
          </div>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main className="admin-main">

        {/* Top Bar */}
        <header className="admin-topbar">
          <div className="topbar-left">
            <h1 className="topbar-title">
              {activeTab === "browse" ? "Browse Glasses" : "Add New Glass"}
            </h1>
            <p className="topbar-sub">
              {activeTab === "browse"
                ? `${filtered.length} product${filtered.length !== 1 ? "s" : ""} found`
                : "Fill in the details to add a new product"}
            </p>
          </div>

          {activeTab === "browse" && (
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                className="search-input"
                type="text"
                placeholder="Search glasses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          )}
        </header>

        {/* Feedback Toast */}
        {feedback.msg && (
          <div className={`admin-toast ${feedback.type}`}>
            {feedback.type === "success" ? "✅" : "⚠️"} {feedback.msg}
          </div>
        )}

        {/* ── BROWSE TAB ── */}
        {activeTab === "browse" && (
          <section className="browse-section">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">👓</div>
                <p>No glasses found</p>
              </div>
            ) : (
              <div className="admin-grid">
                {filtered.map((p) => (
                  <div className="admin-card" key={p._id}>
                    <div className="admin-card-img-wrap">
                      <img src={p.image} alt={p.name} className="admin-card-img" />
                    </div>
                    <div className="admin-card-body">
                      <h3 className="admin-card-name">{p.name}</h3>
                      <p className="admin-card-price">₹{p.price}</p>
                      {p.description && (
                        <p className="admin-card-desc">{p.description}</p>
                      )}
                    </div>
                    <button
                      className={`delete-btn ${deletingId === p._id ? "deleting" : ""}`}
                      onClick={() => handleDeleteProduct(p._id)}
                      disabled={deletingId === p._id}
                    >
                      {deletingId === p._id ? "Removing…" : "🗑 Remove"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ── ADD TAB ── */}
        {activeTab === "add" && (
          <section className="add-section">
            <form className="add-form" onSubmit={handleAddProduct}>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Glass Name <span>*</span></label>
                  <input
                    className="form-input"
                    type="text"
                    placeholder="e.g. Aviator Pro"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Price (₹) <span>*</span></label>
                  <input
                    className="form-input"
                    type="text"
                    placeholder="e.g. 2999"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Image URL <span>*</span></label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="https://... or /glasses/glass1.png"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                />
              </div>

              {image && (
                <div className="img-preview">
                  <p className="preview-label">Preview</p>
                  <img src={image} alt="preview" className="preview-img" />
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Description <span className="optional">(optional)</span></label>
                <textarea
                  className="form-textarea"
                  placeholder="Brief description of the frame style..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => setActiveTab("browse")}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  ＋ Add Glass
                </button>
              </div>

            </form>
          </section>
        )}

      </main>
    </div>
  );
}

export default AdminProducts;