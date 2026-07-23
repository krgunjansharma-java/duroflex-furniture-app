import React, { useState } from "react";
import { X, Trash2, ShoppingBag, ArrowRight, Tag, ShieldCheck, Check } from "lucide-react";

export default function CartDrawer({ isOpen, onClose, cart = [], onUpdateQuantity, onRemoveItem, onProceedToCheckout }) {
  if (!isOpen) return null;

  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const subtotal = cart.reduce((sum, item) => sum + (item.price || item.basePrice) * item.quantity, 0);

  let discount = 0;
  if (appliedCoupon === "DURO10") {
    discount = Math.round(subtotal * 0.1);
  } else if (appliedCoupon === "HEALTHYBACK") {
    discount = Math.min(1500, subtotal);
  }

  const finalTotal = Math.max(0, subtotal - discount);
  const freeGiftThreshold = 15000;
  const progressPercent = Math.min(100, (subtotal / freeGiftThreshold) * 100);

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (code === "DURO10" || code === "HEALTHYBACK") {
      setAppliedCoupon(code);
    } else {
      alert("Invalid coupon code! Try DURO10 or HEALTHYBACK");
    }
  };

  return (
    <>
      <div className="drawer-overlay animate-fade-in" onClick={onClose} />

      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "100%",
          maxWidth: "460px",
          background: "#ffffff",
          zIndex: 1000,
          boxShadow: "-10px 0 30px rgba(0,0,0,0.15)",
          display: "flex",
          flexDirection: "column"
        }}
      >
        {/* Drawer Header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f8fafc" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <ShoppingBag size={20} style={{ color: "#dc2626" }} />
            <h3 style={{ fontSize: "1.2rem", fontWeight: "800", color: "#0f172a" }}>
              Your Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h3>
          </div>
          <button onClick={onClose} style={{ background: "none", color: "#64748b" }}>
            <X size={22} />
          </button>
        </div>

        {/* Free Gift Threshold Bar */}
        <div style={{ background: "#f0fdf4", padding: "12px 20px", borderBottom: "1px solid #bbf7d0" }}>
          <div style={{ fontSize: "0.78rem", fontWeight: "700", color: "#166534", marginBottom: "4px" }}>
            {subtotal >= freeGiftThreshold ? (
              <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <Check size={14} /> FREE Orthopedic Mattress Protector Unlocked!
              </span>
            ) : (
              `Add ₹${(freeGiftThreshold - subtotal).toLocaleString("en-IN")} more for FREE Mattress Protector!`
            )}
          </div>
          <div style={{ width: "100%", height: "6px", background: "#dcfce7", borderRadius: "3px", overflow: "hidden" }}>
            <div style={{ width: `${progressPercent}%`, height: "100%", background: "#16a34a", transition: "width 0.3s" }} />
          </div>
        </div>

        {/* Cart Items List */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", color: "#94a3b8" }}>
              <ShoppingBag size={48} style={{ margin: "0 auto 16px auto", opacity: 0.4 }} />
              <div style={{ fontSize: "1.1rem", fontWeight: "700", color: "#0f172a" }}>Your cart is empty</div>
              <p style={{ fontSize: "0.85rem", marginTop: "6px" }}>Explore our doctor recommended mattresses and furniture.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {cart.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    gap: "14px",
                    padding: "14px",
                    borderRadius: "14px",
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0"
                  }}
                >
                  <img src={item.image} alt={item.name} style={{ width: "70px", height: "70px", borderRadius: "10px", objectFit: "cover" }} />

                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ fontWeight: "700", fontSize: "0.92rem", color: "#0f172a" }}>{item.name}</div>
                      <button onClick={() => onRemoveItem(idx)} style={{ background: "none", color: "#ef4444" }}>
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div style={{ fontSize: "0.75rem", color: "#64748b", margin: "2px 0 6px 0" }}>
                      {item.selectedSize?.label || "Standard"} {item.selectedThickness ? `• ${item.selectedThickness}` : ""}
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", border: "1px solid #cbd5e1", borderRadius: "6px", background: "#ffffff" }}>
                        <button
                          onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                          style={{ padding: "2px 8px", background: "none", fontWeight: "700", color: "#0f172a" }}
                        >
                          -
                        </button>
                        <span style={{ padding: "0 8px", fontSize: "0.85rem", fontWeight: "700" }}>{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                          style={{ padding: "2px 8px", background: "none", fontWeight: "700", color: "#0f172a" }}
                        >
                          +
                        </button>
                      </div>

                      <div style={{ fontWeight: "800", color: "#dc2626", fontSize: "0.95rem" }}>
                        ₹{((item.price || item.basePrice) * item.quantity).toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary & Coupons */}
        {cart.length > 0 && (
          <div style={{ padding: "20px", borderTop: "1px solid #e2e8f0", background: "#ffffff" }}>
            
            {/* Coupon Code Box */}
            <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", background: "#f1f5f9", borderRadius: "10px", padding: "8px 12px", flex: 1 }}>
                <Tag size={16} style={{ color: "#64748b", marginRight: "6px" }} />
                <input
                  type="text"
                  placeholder="Coupon Code (e.g. DURO10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  style={{ border: "none", background: "transparent", outline: "none", fontSize: "0.85rem", textTransform: "uppercase", width: "100%" }}
                />
              </div>
              <button
                onClick={handleApplyCoupon}
                style={{ background: "#0f172a", color: "#ffffff", padding: "8px 16px", borderRadius: "10px", fontWeight: "700", fontSize: "0.82rem" }}
              >
                Apply
              </button>
            </div>

            {appliedCoupon && (
              <div style={{ fontSize: "0.78rem", color: "#059669", fontWeight: "700", marginBottom: "10px" }}>
                ✓ Coupon '{appliedCoupon}' Applied Successfully!
              </div>
            )}

            {/* Price Calculations */}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.88rem", color: "#475569", marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {discount > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", color: "#059669", fontWeight: "700" }}>
                  <span>Discount</span>
                  <span>-₹{discount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Express Doorstep Delivery</span>
                <span style={{ color: "#059669", fontWeight: "700" }}>FREE</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "1.15rem", fontWeight: "800", color: "#0f172a", borderTop: "1px dashed #e2e8f0", paddingTop: "8px" }}>
                <span>Total Payable</span>
                <span style={{ color: "#dc2626" }}>₹{finalTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onProceedToCheckout({ subtotal, discount, finalTotal });
                onClose();
              }}
              style={{
                width: "100%",
                background: "#dc2626",
                color: "#ffffff",
                padding: "14px",
                borderRadius: "30px",
                fontWeight: "700",
                fontSize: "1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                boxShadow: "0 8px 20px rgba(220, 38, 38, 0.3)"
              }}
            >
              Proceed to Express Checkout <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
