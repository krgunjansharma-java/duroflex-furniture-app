import React, { useState } from "react";
import { X, MapPin, Phone, Clock, Search, Video, Compass } from "lucide-react";
import { STORES } from "../data/stores";

export default function StoreLocatorModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [searchCity, setSearchCity] = useState("");
  const [selectedStore, setSelectedStore] = useState(STORES[0]);

  const filteredStores = STORES.filter(
    (s) =>
      s.city.toLowerCase().includes(searchCity.toLowerCase()) ||
      s.pincode.includes(searchCity) ||
      s.name.toLowerCase().includes(searchCity.toLowerCase())
  );

  return (
    <div className="modal-overlay animate-fade-in">
      <div
        style={{
          background: "#ffffff",
          width: "100%",
          maxWidth: "850px",
          maxHeight: "85vh",
          borderRadius: "24px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column"
        }}
      >
        {/* Modal Header */}
        <div style={{ background: "#0f172a", color: "#ffffff", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ background: "#dc2626", padding: "8px", borderRadius: "10px" }}>
              <MapPin size={20} color="#ffffff" />
            </div>
            <div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: "800", color: "#ffffff" }}>Duroflex Store Locator</h3>
              <div style={{ fontSize: "0.78rem", color: "#cbd5e1" }}>Find Experience Centers near you to test mattress firmness</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", color: "#94a3b8", fontSize: "1.2rem" }}>
            <X size={22} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", flex: 1, overflow: "hidden" }}>
          
          {/* Left Store List Panel */}
          <div style={{ borderRight: "1px solid #e2e8f0", padding: "20px", display: "flex", flexDirection: "column" }}>
            {/* Search Input */}
            <div style={{ display: "flex", alignItems: "center", background: "#f1f5f9", borderRadius: "12px", padding: "10px 14px", marginBottom: "16px" }}>
              <Search size={16} style={{ color: "#64748b", marginRight: "8px" }} />
              <input
                type="text"
                placeholder="Enter City or Pincode (e.g. Mumbai, 560034)"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                style={{ border: "none", background: "transparent", outline: "none", fontSize: "0.85rem", width: "100%" }}
              />
            </div>

            {/* Store List */}
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
              {filteredStores.map((store) => {
                const isSelected = selectedStore?.id === store.id;
                return (
                  <div
                    key={store.id}
                    onClick={() => setSelectedStore(store)}
                    style={{
                      padding: "14px",
                      borderRadius: "14px",
                      background: isSelected ? "#fef2f2" : "#f8fafc",
                      border: isSelected ? "2px solid #dc2626" : "1px solid #e2e8f0",
                      cursor: "pointer",
                      transition: "all 0.2s"
                    }}
                  >
                    <div style={{ fontWeight: "700", fontSize: "0.92rem", color: "#0f172a", marginBottom: "4px" }}>
                      {store.name}
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "#64748b", marginBottom: "6px" }}>
                      {store.city} ({store.pincode}) • <span style={{ color: "#0d9488", fontWeight: "700" }}>{store.distance}</span>
                    </div>
                    <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                      {store.highlights.map((h, idx) => (
                        <span key={idx} className="badge-teal" style={{ fontSize: "0.65rem" }}>
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Store Detail Card */}
          <div style={{ padding: "28px", background: "#ffffff", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            {selectedStore && (
              <div>
                <span className="badge-red" style={{ marginBottom: "12px" }}>EXPERIENCE CENTER</span>
                <h3 style={{ fontSize: "1.4rem", fontWeight: "800", color: "#0f172a", marginBottom: "16px" }}>
                  {selectedStore.name}
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: "14px", color: "#475569", fontSize: "0.9rem", marginBottom: "24px" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                    <MapPin size={18} style={{ color: "#dc2626", marginTop: "3px", flexShrink: 0 }} />
                    <div>{selectedStore.address}</div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <Phone size={18} style={{ color: "#0d9488", flexShrink: 0 }} />
                    <div style={{ fontWeight: "700", color: "#0f172a" }}>{selectedStore.phone}</div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <Clock size={18} style={{ color: "#d97706", flexShrink: 0 }} />
                    <div>{selectedStore.timing}</div>
                  </div>
                </div>

                {/* Mock Map Preview */}
                <div style={{ background: "#e2e8f0", borderRadius: "14px", height: "140px", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b", fontSize: "0.85rem", fontWeight: "700" }}>
                  <Compass size={20} style={{ marginRight: "6px", color: "#dc2626" }} /> Interactive Google Map Loaded ({selectedStore.city})
                </div>
              </div>
            )}

            <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
              <a
                href={`tel:${selectedStore?.phone}`}
                style={{
                  flex: 1,
                  background: "#f1f5f9",
                  color: "#0f172a",
                  padding: "12px",
                  borderRadius: "20px",
                  fontWeight: "700",
                  fontSize: "0.85rem",
                  textAlign: "center"
                }}
              >
                Call Store
              </a>

              <button
                onClick={() => alert("Connecting you to Duroflex Store Expert via live video shopping...")}
                style={{
                  flex: 1.5,
                  background: "#dc2626",
                  color: "#ffffff",
                  padding: "12px",
                  borderRadius: "20px",
                  fontWeight: "700",
                  fontSize: "0.85rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px"
                }}
              >
                <Video size={16} /> Live Video Tour
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
