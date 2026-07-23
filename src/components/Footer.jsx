import React from "react";
import { PhoneCall, Mail, MapPin, ShieldCheck, Heart, ArrowRight } from "lucide-react";

export default function Footer({ onOpenStoreLocator, onSelectCategory }) {
  return (
    <footer style={{ background: "#0f172a", color: "#ffffff", paddingTop: "60px", paddingBottom: "30px", borderTop: "4px solid #dc2626" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "40px", marginBottom: "50px" }}>
          
          {/* Brand Col */}
          <div>
            <div style={{ background: "#dc2626", color: "#ffffff", fontWeight: "800", fontSize: "1.4rem", padding: "4px 12px", borderRadius: "8px", display: "inline-flex", alignItems: "center", gap: "4px", marginBottom: "16px" }}>
              duroflex
            </div>
            <p style={{ color: "#94a3b8", fontSize: "0.88rem", lineHeight: 1.6, marginBottom: "20px" }}>
              India’s trusted sleep expert for mattresses, sofas, recliners, pillows and protectors. Engineered for healthy spine support.
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={onOpenStoreLocator}
                style={{ background: "#1e293b", color: "#2dd4bf", padding: "8px 16px", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "6px" }}
              >
                <MapPin size={14} /> Find Nearest Store
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: "1rem", fontWeight: "800", color: "#ffffff", marginBottom: "16px" }}>Shop Categories</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.88rem", color: "#cbd5e1" }}>
              <li><button onClick={() => onSelectCategory("mattresses")} style={{ background: "none", color: "#cbd5e1" }}>Duropedic Orthopedic Mattresses</button></li>
              <li><button onClick={() => onSelectCategory("mattresses")} style={{ background: "none", color: "#cbd5e1" }}>Airboost Cool Mattresses</button></li>
              <li><button onClick={() => onSelectCategory("recliners")} style={{ background: "none", color: "#cbd5e1" }}>Avalon Motorized Recliners</button></li>
              <li><button onClick={() => onSelectCategory("sofas")} style={{ background: "none", color: "#cbd5e1" }}>Haven 3-Seater Sofas</button></li>
              <li><button onClick={() => onSelectCategory("pillows")} style={{ background: "none", color: "#cbd5e1" }}>Cervical Memory Foam Pillows</button></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 style={{ fontSize: "1rem", fontWeight: "800", color: "#ffffff", marginBottom: "16px" }}>Customer Support</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", fontSize: "0.88rem", color: "#cbd5e1" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <PhoneCall size={16} style={{ color: "#dc2626" }} /> 1800 108 5008 (Toll Free)
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Mail size={16} style={{ color: "#0d9488" }} /> support@duroflexworld.com
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <ShieldCheck size={16} style={{ color: "#f59e0b" }} /> 10-Year Digital Warranty Claim
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{ fontSize: "1rem", fontWeight: "800", color: "#ffffff", marginBottom: "16px" }}>Sleep Healthy Club</h4>
            <p style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "14px" }}>
              Subscribe to get exclusive discount vouchers and sleep health tips.
            </p>
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                type="email"
                placeholder="Enter email address"
                style={{ background: "#1e293b", border: "1px solid #334155", color: "#ffffff", padding: "10px 14px", borderRadius: "10px", outline: "none", fontSize: "0.85rem", flex: 1 }}
              />
              <button style={{ background: "#dc2626", color: "#ffffff", padding: "10px 16px", borderRadius: "10px", fontWeight: "700" }}>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: "1px solid #1e293b", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", fontSize: "0.8rem", color: "#64748b" }}>
          <div>© {new Date().getFullYear()} Duroflex Private Limited. All rights reserved.</div>
          <div style={{ display: "flex", gap: "16px" }}>
            <span>Privacy Policy</span>
            <span>Terms & Conditions</span>
            <span>Bulk Orders / Institutional</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
