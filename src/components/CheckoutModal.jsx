import React, { useState } from "react";
import { X, CheckCircle2, ShieldCheck, CreditCard, Sparkles, Truck, Lock } from "lucide-react";
import confetti from "canvas-confetti";

export default function CheckoutModal({ isOpen, onClose, cart = [], summary = {}, onClearCart }) {
  if (!isOpen) return null;

  const [step, setStep] = useState("form"); // 'form' or 'confirmed'
  const [formData, setFormData] = useState({
    name: "Gunjan Kumar",
    phone: "9876543210",
    email: "gunjan@example.com",
    address: "A-402, Highrise Heights, Bandra West",
    city: "Mumbai",
    pincode: "400050",
    paymentMode: "upi"
  });

  const handleCompleteOrder = (e) => {
    e.preventDefault();
    setStep("confirmed");
    onClearCart();

    // Trigger celebration confetti
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="modal-overlay animate-fade-in">
      <div
        style={{
          background: "#ffffff",
          width: "100%",
          maxWidth: "750px",
          maxHeight: "90vh",
          borderRadius: "24px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
          overflow: "hidden",
          position: "relative"
        }}
      >
        {/* Header */}
        <div style={{ background: "#0f172a", color: "#ffffff", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ background: "#dc2626", padding: "6px 10px", borderRadius: "8px", fontWeight: "800" }}>
              duroflex
            </div>
            <h3 style={{ fontSize: "1.15rem", fontWeight: "800", color: "#ffffff" }}>
              {step === "form" ? "Express Checkout" : "Order Confirmed!"}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: "none", color: "#94a3b8" }}>
            <X size={22} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "30px", overflowY: "auto" }}>
          {step === "form" ? (
            <form onSubmit={handleCompleteOrder} style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "30px" }}>
              
              {/* Left Customer Info Form */}
              <div>
                <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "16px", color: "#0f172a" }}>
                  Delivery Address & Contact
                </h4>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "0.85rem" }}>
                  <div>
                    <label style={{ display: "block", fontWeight: "600", marginBottom: "4px", color: "#475569" }}>Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", outline: "none" }}
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    <div>
                      <label style={{ display: "block", fontWeight: "600", marginBottom: "4px", color: "#475569" }}>Phone</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontWeight: "600", marginBottom: "4px", color: "#475569" }}>Pincode</label>
                      <input
                        type="text"
                        required
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", outline: "none" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontWeight: "600", marginBottom: "4px", color: "#475569" }}>Street Address</label>
                    <textarea
                      rows={2}
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", outline: "none", resize: "none" }}
                    />
                  </div>

                  <h4 style={{ fontSize: "1rem", fontWeight: "700", marginTop: "12px", color: "#0f172a" }}>
                    Select Payment Method
                  </h4>

                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {[
                      { id: "upi", label: "Instant UPI (GPay / PhonePe / Paytm)" },
                      { id: "emi", label: "No Cost EMI (HDFC / ICICI Credit Card)" },
                      { id: "card", label: "Credit / Debit Card" },
                      { id: "cod", label: "Cash on Delivery (Available for select pin codes)" }
                    ].map((m) => (
                      <label
                        key={m.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          padding: "10px",
                          borderRadius: "8px",
                          border: formData.paymentMode === m.id ? "2px solid #dc2626" : "1px solid #e2e8f0",
                          background: formData.paymentMode === m.id ? "#fef2f2" : "#ffffff",
                          cursor: "pointer",
                          fontWeight: "600",
                          fontSize: "0.82rem"
                        }}
                      >
                        <input
                          type="radio"
                          name="payment"
                          checked={formData.paymentMode === m.id}
                          onChange={() => setFormData({ ...formData, paymentMode: m.id })}
                        />
                        {m.label}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Order Summary & Pay */}
              <div style={{ background: "#f8fafc", padding: "20px", borderRadius: "16px", border: "1px solid #e2e8f0", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "14px", color: "#0f172a" }}>
                    Order Summary ({cart.length} items)
                  </h4>

                  <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxHeight: "180px", overflowY: "auto", marginBottom: "16px" }}>
                    {cart.map((item, idx) => (
                      <div key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", color: "#475569" }}>
                        <div>
                          <div style={{ fontWeight: "700", color: "#0f172a" }}>{item.name}</div>
                          <div style={{ fontSize: "0.75rem" }}>Qty: {item.quantity}</div>
                        </div>
                        <div style={{ fontWeight: "700", color: "#dc2626" }}>
                          ₹{((item.price || item.basePrice) * item.quantity).toLocaleString("en-IN")}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "12px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.85rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#64748b" }}>
                      <span>Subtotal</span>
                      <span>₹{(summary.subtotal || 0).toLocaleString("en-IN")}</span>
                    </div>
                    {summary.discount > 0 && (
                      <div style={{ display: "flex", justifyContent: "space-between", color: "#059669", fontWeight: "700" }}>
                        <span>Discount</span>
                        <span>-₹{summary.discount.toLocaleString("en-IN")}</span>
                      </div>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#059669", fontWeight: "700" }}>
                      <span>Shipping</span>
                      <span>FREE</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "1.2rem", fontWeight: "800", color: "#0f172a", marginTop: "6px" }}>
                      <span>Total Amount</span>
                      <span style={{ color: "#dc2626" }}>₹{(summary.finalTotal || 0).toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: "20px" }}>
                  <div style={{ fontSize: "0.75rem", color: "#64748b", textAlign: "center", marginBottom: "10px", display: "flex", alignItems: "center", justifyContent: "center", gap: "4px" }}>
                    <Lock size={12} /> 256-Bit SSL Encrypted Secure Payment
                  </div>
                  <button
                    type="submit"
                    style={{
                      width: "100%",
                      background: "#dc2626",
                      color: "#ffffff",
                      padding: "14px",
                      borderRadius: "30px",
                      fontWeight: "700",
                      fontSize: "1rem",
                      boxShadow: "0 8px 20px rgba(220, 38, 38, 0.3)"
                    }}
                  >
                    Place Order (₹{(summary.finalTotal || 0).toLocaleString("en-IN")})
                  </button>
                </div>

              </div>

            </form>
          ) : (
            /* Order Confirmed View */
            <div className="animate-fade-in" style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ width: "70px", height: "70px", borderRadius: "50%", background: "#dcfce7", color: "#16a34a", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px auto" }}>
                <CheckCircle2 size={42} />
              </div>

              <h2 style={{ fontSize: "2rem", fontWeight: "800", color: "#0f172a", marginBottom: "8px" }}>
                Thank You, {formData.name}!
              </h2>

              <p style={{ color: "#059669", fontWeight: "700", fontSize: "1.05rem", marginBottom: "20px" }}>
                Your order #DF-{Math.floor(100000 + Math.random() * 900000)} has been placed successfully.
              </p>

              <div style={{ background: "#f8fafc", padding: "20px", borderRadius: "16px", border: "1px solid #e2e8f0", maxWidth: "480px", margin: "0 auto 28px auto", textAlign: "left", fontSize: "0.88rem", color: "#475569" }}>
                <div style={{ fontWeight: "700", color: "#0f172a", marginBottom: "8px" }}>Delivery Details:</div>
                <div>📍 {formData.address}, {formData.city} - {formData.pincode}</div>
                <div>📞 Contact: {formData.phone}</div>
                <div style={{ marginTop: "10px", color: "#0d9488", fontWeight: "700" }}>
                  🚚 Expected Doorstep Delivery: 3-5 Business Days (Free Unboxing Included)
                </div>
              </div>

              <button
                onClick={onClose}
                style={{
                  background: "#0f172a",
                  color: "#ffffff",
                  padding: "14px 32px",
                  borderRadius: "30px",
                  fontWeight: "700",
                  fontSize: "0.95rem"
                }}
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
