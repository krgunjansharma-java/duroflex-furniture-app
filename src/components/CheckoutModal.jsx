import React, { useState } from "react";
import { X, CheckCircle2, ShieldCheck, CreditCard, Sparkles, Truck, Lock, QrCode, Building2, Wallet, Landmark, PhoneCall, Check } from "lucide-react";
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
    paymentMode: "upi",
    upiId: "gunjan@okaxis",
    cardNumber: "4532 •••• •••• 8921",
    cardExpiry: "12/28",
    cardCvv: "•••",
    cardName: "Gunjan Kumar",
    selectedBank: "HDFC Bank",
    emiTenure: "6 Months",
    walletApp: "Simpl BNPL"
  });

  const [showQr, setShowQr] = useState(false);

  const handleCompleteOrder = (e) => {
    e.preventDefault();
    setStep("confirmed");
    onClearCart();

    // Trigger celebration confetti
    confetti({
      particleCount: 140,
      spread: 90,
      origin: { y: 0.55 }
    });
  };

  const finalAmount = summary.finalTotal || 0;

  return (
    <div className="modal-overlay animate-fade-in">
      <div
        style={{
          background: "#ffffff",
          width: "100%",
          maxWidth: "880px",
          maxHeight: "92vh",
          borderRadius: "24px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
          overflow: "hidden",
          position: "relative",
          display: "flex",
          flexDirection: "column"
        }}
      >
        {/* Header */}
        <div style={{ background: "#0f172a", color: "#ffffff", padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ background: "#dc2626", color: "#ffffff", padding: "4px 10px", borderRadius: "8px", fontWeight: "800", fontSize: "1.1rem" }}>
              duroflex
            </div>
            <div>
              <h3 style={{ fontSize: "1.15rem", fontWeight: "800", color: "#ffffff" }}>
                {step === "form" ? "Express Checkout & Payments" : "Order Confirmed!"}
              </h3>
              <div style={{ fontSize: "0.75rem", color: "#2dd4bf" }}>
                {step === "form" ? "🔒 256-Bit Bank Level Encryption" : "Thank you for choosing Duroflex!"}
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", color: "#94a3b8" }}>
            <X size={22} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "28px", overflowY: "auto", flex: 1 }}>
          {step === "form" ? (
            <form onSubmit={handleCompleteOrder} style={{ display: "grid", gridTemplateColumns: "1.1fr 1.3fr", gap: "28px" }}>
              
              {/* Left Column: Customer Address & Delivery */}
              <div>
                <h4 style={{ fontSize: "0.98rem", fontWeight: "800", marginBottom: "14px", color: "#0f172a", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Truck size={18} style={{ color: "#dc2626" }} /> Shipping Address
                </h4>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.83rem" }}>
                  <div>
                    <label style={{ display: "block", fontWeight: "600", marginBottom: "3px", color: "#475569" }}>Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{ width: "100%", padding: "9px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", outline: "none", fontSize: "0.85rem" }}
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                    <div>
                      <label style={{ display: "block", fontWeight: "600", marginBottom: "3px", color: "#475569" }}>Phone</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        style={{ width: "100%", padding: "9px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", outline: "none", fontSize: "0.85rem" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontWeight: "600", marginBottom: "3px", color: "#475569" }}>Pincode</label>
                      <input
                        type="text"
                        required
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        style={{ width: "100%", padding: "9px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", outline: "none", fontSize: "0.85rem" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontWeight: "600", marginBottom: "3px", color: "#475569" }}>Street Address</label>
                    <textarea
                      rows={2}
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      style={{ width: "100%", padding: "9px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", outline: "none", resize: "none", fontSize: "0.85rem" }}
                    />
                  </div>

                  {/* Order Summary Mini List */}
                  <div style={{ background: "#f8fafc", padding: "14px", borderRadius: "12px", border: "1px solid #e2e8f0", marginTop: "10px" }}>
                    <div style={{ fontWeight: "800", fontSize: "0.88rem", color: "#0f172a", marginBottom: "8px" }}>Order Items ({cart.length})</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxHeight: "100px", overflowY: "auto" }}>
                      {cart.map((item, idx) => (
                        <div key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "#475569" }}>
                          <span style={{ fontWeight: "600" }}>{item.name} x {item.quantity}</span>
                          <span style={{ fontWeight: "700", color: "#dc2626" }}>₹{((item.price || item.basePrice) * item.quantity).toLocaleString("en-IN")}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Comprehensive Payment Selector */}
              <div>
                <h4 style={{ fontSize: "0.98rem", fontWeight: "800", marginBottom: "14px", color: "#0f172a", display: "flex", alignItems: "center", gap: "6px" }}>
                  <CreditCard size={18} style={{ color: "#0d9488" }} /> Select Payment Mode
                </h4>

                {/* Main Payment Tabs */}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "16px" }}>
                  
                  {/* 1. UPI & QR Code */}
                  <div
                    style={{
                      borderRadius: "12px",
                      border: formData.paymentMode === "upi" ? "2px solid #dc2626" : "1px solid #e2e8f0",
                      background: formData.paymentMode === "upi" ? "#fef2f2" : "#ffffff",
                      overflow: "hidden"
                    }}
                  >
                    <label
                      onClick={() => setFormData({ ...formData, paymentMode: "upi" })}
                      style={{ padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <input type="radio" name="payTab" checked={formData.paymentMode === "upi"} readOnly />
                        <div>
                          <div style={{ fontWeight: "800", fontSize: "0.88rem", color: "#0f172a" }}>UPI / QR Code</div>
                          <div style={{ fontSize: "0.72rem", color: "#64748b" }}>Google Pay, PhonePe, Paytm, BHIM (0% Fee)</div>
                        </div>
                      </div>
                      <span className="badge-teal" style={{ fontSize: "0.65rem" }}>INSTANT 0% FEE</span>
                    </label>

                    {formData.paymentMode === "upi" && (
                      <div style={{ padding: "0 14px 14px 14px", borderTop: "1px solid #fecaca", paddingTop: "10px" }}>
                        <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
                          <input
                            type="text"
                            placeholder="Enter VPA ID (e.g. mobile@upi)"
                            value={formData.upiId}
                            onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                            style={{ flex: 1, padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "0.8rem", outline: "none" }}
                          />
                          <button
                            type="button"
                            onClick={() => setShowQr(!showQr)}
                            style={{ background: "#0f172a", color: "#ffffff", padding: "8px 12px", borderRadius: "6px", fontSize: "0.78rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "4px" }}
                          >
                            <QrCode size={14} /> {showQr ? "Hide QR" : "Show QR"}
                          </button>
                        </div>

                        {showQr && (
                          <div style={{ textAlign: "center", background: "#ffffff", padding: "12px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                            <div style={{ width: "120px", height: "120px", background: "#0f172a", margin: "0 auto 8px auto", borderRadius: "8px", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", flexDirection: "column", padding: "10px" }}>
                              <QrCode size={48} color="#2dd4bf" />
                              <span style={{ marginTop: "4px", fontSize: "0.65rem" }}>SCAN TO PAY ₹{finalAmount.toLocaleString("en-IN")}</span>
                            </div>
                            <div style={{ fontSize: "0.72rem", color: "#64748b" }}>Scan using GPay / PhonePe / Paytm camera</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* 2. No Cost EMI */}
                  <div
                    style={{
                      borderRadius: "12px",
                      border: formData.paymentMode === "emi" ? "2px solid #dc2626" : "1px solid #e2e8f0",
                      background: formData.paymentMode === "emi" ? "#fef2f2" : "#ffffff",
                      overflow: "hidden"
                    }}
                  >
                    <label
                      onClick={() => setFormData({ ...formData, paymentMode: "emi" })}
                      style={{ padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <input type="radio" name="payTab" checked={formData.paymentMode === "emi"} readOnly />
                        <div>
                          <div style={{ fontWeight: "800", fontSize: "0.88rem", color: "#0f172a" }}>No Cost EMI</div>
                          <div style={{ fontSize: "0.72rem", color: "#64748b" }}>HDFC / ICICI / Axis / SBI / Bajaj Finserv</div>
                        </div>
                      </div>
                      <span className="badge-red" style={{ fontSize: "0.65rem" }}>SAVE ₹1,500</span>
                    </label>

                    {formData.paymentMode === "emi" && (
                      <div style={{ padding: "0 14px 14px 14px", borderTop: "1px solid #fecaca", paddingTop: "10px", fontSize: "0.8rem" }}>
                        <div style={{ fontWeight: "700", color: "#0f172a", marginBottom: "6px" }}>Select Bank & Tenure:</div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "6px" }}>
                          {[
                            { tenure: "3 Months", emi: Math.round(finalAmount / 3), discount: "No Cost EMI" },
                            { tenure: "6 Months", emi: Math.round(finalAmount / 6), discount: "No Cost EMI" },
                            { tenure: "12 Months", emi: Math.round(finalAmount / 12), discount: "Low EMI" }
                          ].map((e, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setFormData({ ...formData, emiTenure: e.tenure })}
                              style={{
                                padding: "8px",
                                borderRadius: "8px",
                                border: formData.emiTenure === e.tenure ? "2px solid #0d9488" : "1px solid #cbd5e1",
                                background: formData.emiTenure === e.tenure ? "#ccfbf1" : "#ffffff",
                                textAlign: "center"
                              }}
                            >
                              <div style={{ fontWeight: "800", color: "#0f172a", fontSize: "0.75rem" }}>{e.tenure}</div>
                              <div style={{ fontWeight: "800", color: "#dc2626", fontSize: "0.8rem" }}>₹{e.emi}/mo</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 3. Credit & Debit Cards */}
                  <div
                    style={{
                      borderRadius: "12px",
                      border: formData.paymentMode === "card" ? "2px solid #dc2626" : "1px solid #e2e8f0",
                      background: formData.paymentMode === "card" ? "#fef2f2" : "#ffffff",
                      overflow: "hidden"
                    }}
                  >
                    <label
                      onClick={() => setFormData({ ...formData, paymentMode: "card" })}
                      style={{ padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <input type="radio" name="payTab" checked={formData.paymentMode === "card"} readOnly />
                        <div>
                          <div style={{ fontWeight: "800", fontSize: "0.88rem", color: "#0f172a" }}>Credit / Debit Card</div>
                          <div style={{ fontSize: "0.72rem", color: "#64748b" }}>Visa, Mastercard, RuPay, Amex</div>
                        </div>
                      </div>
                    </label>

                    {formData.paymentMode === "card" && (
                      <div style={{ padding: "0 14px 14px 14px", borderTop: "1px solid #fecaca", paddingTop: "10px", display: "flex", flexDirection: "column", gap: "8px" }}>
                        <input
                          type="text"
                          placeholder="Card Number (e.g. 4532 0123 4567 8921)"
                          value={formData.cardNumber}
                          onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                          style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "0.8rem", outline: "none" }}
                        />
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                          <input
                            type="text"
                            placeholder="MM / YY"
                            value={formData.cardExpiry}
                            onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                            style={{ padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "0.8rem", outline: "none" }}
                          />
                          <input
                            type="password"
                            placeholder="CVV (3 digits)"
                            value={formData.cardCvv}
                            onChange={(e) => setFormData({ ...formData, cardCvv: e.target.value })}
                            style={{ padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "0.8rem", outline: "none" }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 4. Net Banking & Wallets */}
                  <div
                    style={{
                      borderRadius: "12px",
                      border: formData.paymentMode === "netbanking" ? "2px solid #dc2626" : "1px solid #e2e8f0",
                      background: formData.paymentMode === "netbanking" ? "#fef2f2" : "#ffffff",
                      overflow: "hidden"
                    }}
                  >
                    <label
                      onClick={() => setFormData({ ...formData, paymentMode: "netbanking" })}
                      style={{ padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <input type="radio" name="payTab" checked={formData.paymentMode === "netbanking"} readOnly />
                        <div>
                          <div style={{ fontWeight: "800", fontSize: "0.88rem", color: "#0f172a" }}>Net Banking / Simpl BNPL</div>
                          <div style={{ fontSize: "0.72rem", color: "#64748b" }}>SBI, HDFC, ICICI, Axis, Simpl Buy Now Pay Later</div>
                        </div>
                      </div>
                    </label>

                    {formData.paymentMode === "netbanking" && (
                      <div style={{ padding: "0 14px 14px 14px", borderTop: "1px solid #fecaca", paddingTop: "10px" }}>
                        <select
                          value={formData.selectedBank}
                          onChange={(e) => setFormData({ ...formData, selectedBank: e.target.value })}
                          style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "0.8rem", outline: "none" }}
                        >
                          <option value="HDFC Bank">HDFC Bank</option>
                          <option value="State Bank of India">State Bank of India (SBI)</option>
                          <option value="ICICI Bank">ICICI Bank</option>
                          <option value="Axis Bank">Axis Bank</option>
                          <option value="Kotak Mahindra">Kotak Mahindra Bank</option>
                          <option value="Simpl BNPL">Simpl Pay in 3 Installments (0% Interest)</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* 5. Cash on Delivery */}
                  <div
                    style={{
                      borderRadius: "12px",
                      border: formData.paymentMode === "cod" ? "2px solid #dc2626" : "1px solid #e2e8f0",
                      background: formData.paymentMode === "cod" ? "#fef2f2" : "#ffffff",
                      padding: "12px 14px"
                    }}
                  >
                    <label
                      onClick={() => setFormData({ ...formData, paymentMode: "cod" })}
                      style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}
                    >
                      <input type="radio" name="payTab" checked={formData.paymentMode === "cod"} readOnly />
                      <div>
                        <div style={{ fontWeight: "800", fontSize: "0.88rem", color: "#0f172a" }}>Cash / Card on Delivery</div>
                        <div style={{ fontSize: "0.72rem", color: "#64748b" }}>Pay via Cash, UPI scanner, or Card machine upon doorstep delivery</div>
                      </div>
                    </label>
                  </div>

                </div>

                {/* Final Order Submit Button */}
                <button
                  type="submit"
                  style={{
                    width: "100%",
                    background: "#dc2626",
                    color: "#ffffff",
                    padding: "14px",
                    borderRadius: "30px",
                    fontWeight: "800",
                    fontSize: "1rem",
                    boxShadow: "0 10px 25px rgba(220, 38, 38, 0.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px"
                  }}
                >
                  <Lock size={18} /> Pay ₹{finalAmount.toLocaleString("en-IN")} Securely
                </button>

              </div>

            </form>
          ) : (
            /* Order Confirmed Screen */
            <div className="animate-fade-in" style={{ textAlign: "center", padding: "24px 0" }}>
              <div style={{ width: "76px", height: "76px", borderRadius: "50%", background: "#dcfce7", color: "#16a34a", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px auto" }}>
                <CheckCircle2 size={46} />
              </div>

              <h2 style={{ fontSize: "2.1rem", fontWeight: "800", color: "#0f172a", marginBottom: "8px" }}>
                Order Confirmed, {formData.name}!
              </h2>

              <p style={{ color: "#059669", fontWeight: "800", fontSize: "1.1rem", marginBottom: "24px" }}>
                Order ID: #DF-{Math.floor(100000 + Math.random() * 900000)} • Payment via {formData.paymentMode.toUpperCase()}
              </p>

              <div style={{ background: "#f8fafc", padding: "20px", borderRadius: "18px", border: "1px solid #e2e8f0", maxWidth: "520px", margin: "0 auto 28px auto", textAlign: "left", fontSize: "0.88rem", color: "#475569" }}>
                <div style={{ fontWeight: "800", color: "#0f172a", marginBottom: "8px", fontSize: "0.95rem" }}>📍 Delivery Summary:</div>
                <div style={{ color: "#0f172a", fontWeight: "600" }}>{formData.address}, {formData.city} - {formData.pincode}</div>
                <div>📞 Mobile: {formData.phone}</div>
                <div style={{ marginTop: "12px", background: "#ccfbf1", color: "#0f766e", padding: "8px 12px", borderRadius: "10px", fontWeight: "700", fontSize: "0.82rem", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Truck size={16} /> Estimated Delivery: 3-5 Days (Free Unboxing Included)
                </div>
              </div>

              <button
                onClick={onClose}
                style={{
                  background: "#0f172a",
                  color: "#ffffff",
                  padding: "14px 36px",
                  borderRadius: "30px",
                  fontWeight: "800",
                  fontSize: "1rem"
                }}
              >
                Back to Home Page
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
