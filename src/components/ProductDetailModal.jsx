import React, { useState } from "react";
import { X, Star, ShieldCheck, Truck, RotateCcw, ShoppingBag, CreditCard, Check, Stethoscope, ChevronRight } from "lucide-react";

export default function ProductDetailModal({ product, isOpen, onClose, onAddToCart, onBuyNow }) {
  if (!isOpen || !product) return null;

  const [selectedSize, setSelectedSize] = useState(product.sizes?.[1] || product.sizes?.[0]);
  const [selectedThickness, setSelectedThickness] = useState(product.thicknesses?.[0] || "");
  const [activeTab, setActiveTab] = useState("overview");

  const calculatedPrice = Math.round(product.basePrice * (selectedSize?.priceMultiplier || 1));
  const calculatedOriginalPrice = Math.round(product.originalPrice * (selectedSize?.priceMultiplier || 1));

  return (
    <div className="modal-overlay animate-fade-in">
      <div
        style={{
          background: "#ffffff",
          width: "100%",
          maxWidth: "960px",
          maxHeight: "90vh",
          borderRadius: "24px",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.3)",
          overflowY: "auto",
          position: "relative",
          display: "flex",
          flexDirection: "column"
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            zIndex: 10,
            background: "#f1f5f9",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#0f172a"
          }}
          aria-label="Close Product View"
        >
          <X size={20} />
        </button>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
          
          {/* Left Product Image Section */}
          <div style={{ background: "#f8fafc", padding: "40px 30px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ position: "relative", borderRadius: "16px", overflow: "hidden", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", marginBottom: "20px" }}>
              <img src={product.image} alt={product.name} style={{ width: "100%", height: "340px", objectFit: "cover" }} />
              <div style={{ position: "absolute", top: "14px", left: "14px" }}>
                <span className="badge-red">{product.badge || "Doctor Recommended"}</span>
              </div>
            </div>

            {/* Quick Guarantees */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", background: "#ffffff", padding: "16px", borderRadius: "14px", border: "1px solid #e2e8f0", fontSize: "0.8rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#0f172a", fontWeight: "600" }}>
                <RotateCcw size={16} style={{ color: "#0d9488" }} /> {product.trialDays} Nights Trial
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#0f172a", fontWeight: "600" }}>
                <ShieldCheck size={16} style={{ color: "#dc2626" }} /> {product.warranty} Warranty
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#0f172a", fontWeight: "600" }}>
                <Truck size={16} style={{ color: "#2563eb" }} /> Free Shipping
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#0f172a", fontWeight: "600" }}>
                <CreditCard size={16} style={{ color: "#d97706" }} /> No Cost EMI
              </div>
            </div>
          </div>

          {/* Right Spec & Configurator Section */}
          <div style={{ padding: "40px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            
            <div>
              {/* Rating */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "4px", background: "#fef3c7", color: "#b45309", padding: "2px 8px", borderRadius: "12px", fontSize: "0.8rem", fontWeight: "800" }}>
                  <Star size={14} fill="#b45309" /> {product.rating}
                </div>
                <span style={{ fontSize: "0.82rem", color: "#64748b" }}>({product.reviewsCount} verified reviews)</span>
              </div>

              <h2 style={{ fontSize: "1.8rem", fontWeight: "800", color: "#0f172a", marginBottom: "6px" }}>
                {product.name}
              </h2>

              <p style={{ fontSize: "0.92rem", color: "#64748b", marginBottom: "20px" }}>
                {product.tagline}
              </p>

              {/* Price Calculation */}
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "24px", paddingBottom: "16px", borderBottom: "1px solid #e2e8f0" }}>
                <span style={{ fontSize: "2rem", fontWeight: "800", color: "#dc2626" }}>
                  ₹{calculatedPrice.toLocaleString("en-IN")}
                </span>
                <span style={{ fontSize: "1.1rem", color: "#94a3b8", textDecoration: "line-through" }}>
                  ₹{calculatedOriginalPrice.toLocaleString("en-IN")}
                </span>
                <span className="badge-teal">Save {product.discountPercent}%</span>
              </div>

              {/* Size Selector */}
              {product.sizes && (
                <div style={{ marginBottom: "20px" }}>
                  <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "#0f172a", marginBottom: "8px" }}>
                    SELECT BED SIZE:
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                    {product.sizes.map((sz, idx) => {
                      const isSelected = selectedSize?.label === sz.label;
                      return (
                        <button
                          key={idx}
                          onClick={() => setSelectedSize(sz)}
                          style={{
                            padding: "10px 12px",
                            borderRadius: "10px",
                            border: isSelected ? "2px solid #dc2626" : "1px solid #cbd5e1",
                            background: isSelected ? "#fef2f2" : "#ffffff",
                            color: isSelected ? "#dc2626" : "#0f172a",
                            fontWeight: "700",
                            fontSize: "0.82rem",
                            textAlign: "left",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                          }}
                        >
                          <span>{sz.label}</span>
                          {isSelected && <Check size={14} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Thickness Selector */}
              {product.thicknesses && (
                <div style={{ marginBottom: "24px" }}>
                  <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "#0f172a", marginBottom: "8px" }}>
                    SELECT THICKNESS:
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {product.thicknesses.map((th, idx) => {
                      const isSelected = selectedThickness === th;
                      return (
                        <button
                          key={idx}
                          onClick={() => setSelectedThickness(th)}
                          style={{
                            padding: "8px 16px",
                            borderRadius: "20px",
                            border: isSelected ? "2px solid #0d9488" : "1px solid #cbd5e1",
                            background: isSelected ? "#ccfbf1" : "#ffffff",
                            color: isSelected ? "#0f766e" : "#0f172a",
                            fontWeight: "700",
                            fontSize: "0.82rem"
                          }}
                        >
                          {th}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* CTA Buttons */}
            <div style={{ display: "flex", gap: "14px", marginTop: "20px" }}>
              <button
                onClick={() => {
                  onAddToCart({ ...product, selectedSize, selectedThickness, price: calculatedPrice });
                  onClose();
                }}
                style={{
                  flex: 1,
                  background: "#0f172a",
                  color: "#ffffff",
                  padding: "14px",
                  borderRadius: "30px",
                  fontWeight: "700",
                  fontSize: "0.95rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px"
                }}
              >
                <ShoppingBag size={18} /> Add to Cart
              </button>

              <button
                onClick={() => {
                  onBuyNow({ ...product, selectedSize, selectedThickness, price: calculatedPrice });
                  onClose();
                }}
                style={{
                  flex: 1,
                  background: "#dc2626",
                  color: "#ffffff",
                  padding: "14px",
                  borderRadius: "30px",
                  fontWeight: "700",
                  fontSize: "0.95rem",
                  boxShadow: "0 8px 20px rgba(220, 38, 38, 0.3)"
                }}
              >
                Buy Now
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
