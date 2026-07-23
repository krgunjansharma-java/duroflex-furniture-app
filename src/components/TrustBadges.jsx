import React from "react";
import { Stethoscope, Moon, ShieldCheck, Truck, CreditCard } from "lucide-react";

export default function TrustBadges() {
  const badges = [
    {
      icon: Stethoscope,
      title: "Doctor Recommended",
      desc: "5-Zone Spine Support certified by NHA",
      color: "#dc2626"
    },
    {
      icon: Moon,
      title: "100 Nights Free Trial",
      desc: "Risk-free home trial with 100% refund",
      color: "#0d9488"
    },
    {
      icon: ShieldCheck,
      title: "Up to 10 Year Warranty",
      desc: "Assured long life & shape retention",
      color: "#2563eb"
    },
    {
      icon: Truck,
      title: "Free Express Shipping",
      desc: "Safe unboxing & doorstep delivery",
      color: "#7c3aed"
    },
    {
      icon: CreditCard,
      title: "No-Cost EMI Offers",
      desc: "Easy monthly plans starting ₹999/mo",
      color: "#d97706"
    }
  ];

  return (
    <section style={{ background: "#ffffff", borderBottom: "1px solid #e2e8f0", padding: "30px 0" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px" }}>
          {badges.map((b, idx) => {
            const IconComp = b.icon;
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "12px 16px",
                  borderRadius: "14px",
                  background: "#f8fafc",
                  transition: "transform 0.2s, box-shadow 0.2s"
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: `${b.color}15`,
                    color: b.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0
                  }}
                >
                  <IconComp size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: "700", color: "#0f172a", marginBottom: "2px" }}>
                    {b.title}
                  </h4>
                  <p style={{ fontSize: "0.78rem", color: "#64748b", lineHeight: 1.3 }}>{b.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
