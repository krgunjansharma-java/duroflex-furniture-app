import React, { useState } from "react";
import { Star, ShieldCheck, Heart, ShoppingBag, Eye, Stethoscope, SlidersHorizontal } from "lucide-react";
import { CATEGORIES } from "../data/products";

export default function ProductCatalog({
  products = [],
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
  wishlist = [],
  onToggleWishlist
}) {
  const [priceSort, setPriceSort] = useState("default"); // 'low-high', 'high-low'
  const [filterFirmness, setFilterFirmness] = useState("all");

  const filteredProducts = products.filter((p) => {
    if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
    if (filterFirmness !== "all" && !p.firmness.toLowerCase().includes(filterFirmness.toLowerCase())) return false;
    return true;
  }).sort((a, b) => {
    if (priceSort === "low-high") return a.basePrice - b.basePrice;
    if (priceSort === "high-low") return b.basePrice - a.basePrice;
    return 0;
  });

  return (
    <section id="catalog" style={{ padding: "60px 0", background: "#ffffff" }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <span className="badge-red" style={{ marginBottom: "8px" }}>DUROFLEX RANGE</span>
            <h2 style={{ fontSize: "2.2rem", fontWeight: "800", color: "#0f172a" }}>
              Explore Doctor Recommended Furniture & Mattresses
            </h2>
          </div>

          {/* Sorting & Filter controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "#f8fafc", padding: "8px 14px", borderRadius: "20px", border: "1px solid #e2e8f0", fontSize: "0.85rem" }}>
              <SlidersHorizontal size={14} style={{ color: "#64748b" }} />
              <select
                value={priceSort}
                onChange={(e) => setPriceSort(e.target.value)}
                style={{ border: "none", background: "transparent", outline: "none", fontWeight: "600", color: "#0f172a" }}
              >
                <option value="default">Sort by: Featured</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div style={{ display: "flex", gap: "12px", overflowX: "auto", paddingBottom: "12px", marginBottom: "36px" }}>
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                style={{
                  padding: "12px 24px",
                  borderRadius: "30px",
                  fontWeight: "700",
                  fontSize: "0.92rem",
                  background: isActive ? "#0f172a" : "#f1f5f9",
                  color: isActive ? "#ffffff" : "#475569",
                  whiteSpace: "nowrap",
                  transition: "all 0.25s",
                  boxShadow: isActive ? "0 8px 16px rgba(15, 23, 42, 0.2)" : "none"
                }}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "30px" }}>
          {filteredProducts.map((product) => {
            const isWishlisted = wishlist.includes(product.id);
            return (
              <div
                key={product.id}
                style={{
                  background: "#ffffff",
                  borderRadius: "20px",
                  border: "1px solid #e2e8f0",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-sm)",
                  transition: "all 0.3s ease",
                  position: "relative",
                  display: "flex",
                  flexDirection: "column"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "var(--shadow-lg)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                }}
              >
                {/* Product Badge */}
                <div style={{ position: "absolute", top: "14px", left: "14px", zIndex: 5, display: "flex", flexDirection: "column", gap: "6px" }}>
                  {product.badge && (
                    <span className={product.badge.includes("Doctor") ? "badge-red pulse-glow" : "badge-teal"}>
                      {product.badge}
                    </span>
                  )}
                  <span className="badge-gold">Save {product.discountPercent}%</span>
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={() => onToggleWishlist(product.id)}
                  style={{
                    position: "absolute",
                    top: "14px",
                    right: "14px",
                    zIndex: 5,
                    background: "#ffffff",
                    border: "none",
                    borderRadius: "50%",
                    width: "36px",
                    height: "36px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    color: isWishlisted ? "#dc2626" : "#94a3b8"
                  }}
                  aria-label="Wishlist button"
                >
                  <Heart size={18} fill={isWishlisted ? "#dc2626" : "none"} />
                </button>

                {/* Image Container with Quick View Hover */}
                <div style={{ position: "relative", height: "240px", overflow: "hidden", background: "#f8fafc", cursor: "pointer" }} onClick={() => onSelectProduct(product)}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                  />

                  {/* Quick View Hover Button */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(15, 23, 42, 0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: 0,
                      transition: "opacity 0.25s"
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = 0)}
                  >
                    <span
                      style={{
                        background: "#ffffff",
                        color: "#0f172a",
                        padding: "10px 20px",
                        borderRadius: "20px",
                        fontWeight: "700",
                        fontSize: "0.85rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        boxShadow: "0 10px 20px rgba(0,0,0,0.2)"
                      }}
                    >
                      <Eye size={16} /> Quick Inspect
                    </span>
                  </div>
                </div>

                {/* Product Content Details */}
                <div style={{ padding: "20px", display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
                  <div>
                    {/* Rating & Reviews */}
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.8rem", color: "#64748b", marginBottom: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "2px", color: "#f59e0b", fontWeight: "800" }}>
                        <Star size={14} fill="#f59e0b" /> {product.rating}
                      </div>
                      <span>({product.reviewsCount} reviews)</span>
                      <span style={{ color: "#cbd5e1" }}>•</span>
                      <span style={{ color: "#0d9488", fontWeight: "600" }}>{product.warranty} Warranty</span>
                    </div>

                    <h3 style={{ fontSize: "1.2rem", fontWeight: "800", color: "#0f172a", marginBottom: "6px", cursor: "pointer" }} onClick={() => onSelectProduct(product)}>
                      {product.name}
                    </h3>

                    <p style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: "16px", height: "38px", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                      {product.tagline}
                    </p>
                  </div>

                  <div>
                    {/* Price & EMI */}
                    <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "16px" }}>
                      <span style={{ fontSize: "1.4rem", fontWeight: "800", color: "#dc2626" }}>
                        ₹{product.basePrice.toLocaleString("en-IN")}
                      </span>
                      <span style={{ fontSize: "0.9rem", color: "#94a3b8", textDecoration: "line-through" }}>
                        ₹{product.originalPrice.toLocaleString("en-IN")}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "#059669", fontWeight: "700" }}>
                        EMI from ₹{Math.round(product.basePrice / 12)}/mo
                      </span>
                    </div>

                    {/* Actions */}
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button
                        onClick={() => onSelectProduct(product)}
                        style={{
                          flex: 1,
                          background: "#f1f5f9",
                          color: "#0f172a",
                          padding: "10px",
                          borderRadius: "12px",
                          fontWeight: "700",
                          fontSize: "0.85rem"
                        }}
                      >
                        Customize
                      </button>
                      <button
                        onClick={() => onAddToCart(product)}
                        style={{
                          flex: 1.4,
                          background: "#0f172a",
                          color: "#ffffff",
                          padding: "10px",
                          borderRadius: "12px",
                          fontWeight: "700",
                          fontSize: "0.85rem",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px"
                        }}
                      >
                        <ShoppingBag size={16} /> Add to Cart
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
