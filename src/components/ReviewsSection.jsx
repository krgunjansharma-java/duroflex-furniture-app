import React from "react";
import { Star, CheckCircle2, Quote, ThumbsUp, ShieldCheck, Award } from "lucide-react";

export default function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: "Dr. Rajesh Sharma",
      title: "Orthopedic Surgeon, Mumbai",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80",
      rating: 5,
      verified: true,
      quote: "I frequently recommend Duroflex Duropedic to patients with lumbar spine pain. The 5-zone support foam maintains natural lordotic curve during sleep, preventing morning back stiffness."
    },
    {
      id: 2,
      name: "Priya V.",
      title: "Verified Buyer, Bengaluru",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
      rating: 5,
      verified: true,
      quote: "Bought the Duropedic Posture Perfect 3 months ago. My husband had severe lower back pain from long desk hours, and within 2 weeks of using this mattress, his pain has reduced completely!"
    },
    {
      id: 3,
      name: "Vikramaditya S.",
      title: "Verified Buyer, Delhi",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80",
      rating: 5,
      verified: true,
      quote: "The Avalon Motorized Recliner is the best purchase I made for our living room. Super silent motor, smooth leg lift, and built-in USB charger makes working from home so comfortable."
    }
  ];

  return (
    <section style={{ padding: "70px 0", background: "#ffffff", borderTop: "1px solid #e2e8f0" }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 48px auto" }}>
          <span className="badge-gold" style={{ marginBottom: "12px" }}>50,000+ HAPPY SLEEPERS</span>
          <h2 style={{ fontSize: "2.3rem", fontWeight: "800", color: "#0f172a", marginBottom: "14px" }}>
            Recommended by Doctors, Loved by Customers
          </h2>
          <p style={{ color: "#475569", fontSize: "1.05rem" }}>
            See why Duroflex is rated 4.9/5 stars across India for spine support and long-lasting comfort.
          </p>
        </div>

        {/* Rating Breakdown Banner */}
        <div
          style={{
            background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
            color: "#ffffff",
            padding: "24px 36px",
            borderRadius: "20px",
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
            marginBottom: "48px"
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2.6rem", fontWeight: "800", color: "#f59e0b" }}>4.9 ★</div>
            <div style={{ fontSize: "0.82rem", color: "#cbd5e1" }}>Average Customer Rating</div>
          </div>
          <div style={{ width: "1px", height: "40px", background: "rgba(255,255,255,0.15)" }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2.6rem", fontWeight: "800", color: "#2dd4bf" }}>98.6%</div>
            <div style={{ fontSize: "0.82rem", color: "#cbd5e1" }}>Report Reduced Back Pain</div>
          </div>
          <div style={{ width: "1px", height: "40px", background: "rgba(255,255,255,0.15)" }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2.6rem", fontWeight: "800", color: "#fca5a5" }}>100%</div>
            <div style={{ fontSize: "0.82rem", color: "#cbd5e1" }}>NHA Doctor Certification</div>
          </div>
        </div>

        {/* Reviews Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "28px" }}>
          {reviews.map((r) => (
            <div
              key={r.id}
              style={{
                background: "#f8fafc",
                borderRadius: "20px",
                padding: "28px",
                border: "1px solid #e2e8f0",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "var(--shadow-sm)"
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <div style={{ display: "flex", gap: "2px" }}>
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                  {r.verified && (
                    <span style={{ fontSize: "0.75rem", color: "#059669", fontWeight: "700", display: "flex", alignItems: "center", gap: "4px" }}>
                      <CheckCircle2 size={14} /> Verified Buyer
                    </span>
                  )}
                </div>

                <p style={{ fontSize: "0.95rem", color: "#334155", fontStyle: "italic", lineHeight: 1.6, marginBottom: "24px" }}>
                  "{r.quote}"
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "12px", borderTop: "1px solid #e2e8f0", paddingTop: "16px" }}>
                <img src={r.avatar} alt={r.name} style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover" }} />
                <div>
                  <div style={{ fontWeight: "800", fontSize: "0.95rem", color: "#0f172a" }}>{r.name}</div>
                  <div style={{ fontSize: "0.78rem", color: "#64748b" }}>{r.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
