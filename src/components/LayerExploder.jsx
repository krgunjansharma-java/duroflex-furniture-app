import React, { useState } from "react";
import { Stethoscope, CheckCircle2, ShieldAlert, Sparkles, Layers } from "lucide-react";

export default function LayerExploder({ onSelectProduct, products = [] }) {
  const [activeLayer, setActiveLayer] = useState(2); // 5-Zone Support active by default

  const orthoMattress = products.find((p) => p.id === "duropedic-posture-perfect") || products[0];

  const layersInfo = [
    {
      step: 1,
      title: "Anti-Microbial Knitted Fabric",
      tech: "Triple Anti-Microbial Shield",
      color: "#0284c7",
      detail: "Ultra-breathable premium jacquard knit fabric treated to eliminate 99.9% of dust mites, bacteria, and allergens, keeping your sleep environment fresh and hygienic."
    },
    {
      step: 2,
      title: "Pressure Relieving Memory Foam",
      tech: "Adapt-Density Visco Foam",
      color: "#7c3aed",
      detail: "Conforms precisely to your body contour, distributing body weight evenly to reduce pressure build-up on hip bones and shoulders by 40%."
    },
    {
      step: 3,
      title: "5-Zone Orthopedic Support Foam",
      tech: "NHA Certified Spine Alignment",
      color: "#dc2626",
      isHighlight: true,
      detail: "The heart of Duropedic technology. Features 5 differentiated firmness zones tailored for Head, Shoulders, Lower Back (Lumbar), Knees, and Ankle support to keep your spine in neutral posture."
    },
    {
      step: 4,
      title: "High Resilience Foundation Core",
      tech: "Sag-Proof Duro Density Foam",
      color: "#059669",
      detail: "Engineered high-density structural base that provides optimal counter-force, preventing mattress sagging for up to 10 full years."
    },
    {
      step: 5,
      title: "Anti-Skid Base Fabric",
      tech: "GripLock Bottom Weave",
      color: "#475569",
      detail: "Protective heavy-duty bottom layer that locks the mattress firmly onto any bed base, preventing slippage during movement."
    }
  ];

  return (
    <section style={{ padding: "70px 0", background: "linear-gradient(180deg, #f8fafc 0%, #edf2f7 100%)" }}>
      <div className="container">
        
        {/* Section Heading */}
        <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 48px auto" }}>
          <div className="badge-red" style={{ marginBottom: "12px" }}>
            <Stethoscope size={14} /> DOCTOR-APPROVED SCIENCE
          </div>
          <h2 style={{ fontSize: "2.3rem", fontWeight: "800", color: "#0f172a", marginBottom: "14px" }}>
            Inside Duroflex 5-Zone Spine Support Tech
          </h2>
          <p style={{ color: "#475569", fontSize: "1.05rem" }}>
            See why the National Health Academy endorses Duropedic as India's leading orthopedic sleep technology.
          </p>
        </div>

        {/* Interactive Layer Visualizer Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "40px", alignItems: "center" }}>
          
          {/* Interactive Stack Visualizer */}
          <div style={{ background: "#ffffff", padding: "30px", borderRadius: "24px", boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", fontSize: "0.85rem", color: "#64748b", fontWeight: "700" }}>
              <span>CLICK ANY LAYER TO EXPLORE</span>
              <span style={{ color: "#dc2626", display: "flex", alignItems: "center", gap: "4px" }}>
                <Layers size={14} /> 5 Layers Exploded View
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {layersInfo.map((l, idx) => {
                const isActive = activeLayer === idx;
                return (
                  <div
                    key={l.step}
                    onClick={() => setActiveLayer(idx)}
                    style={{
                      padding: "16px 20px",
                      borderRadius: "14px",
                      background: isActive ? `${l.color}10` : "#f8fafc",
                      border: isActive ? `2px solid ${l.color}` : "1px solid #e2e8f0",
                      cursor: "pointer",
                      transition: "all 0.25s ease",
                      transform: isActive ? "scale(1.02)" : "scale(1)",
                      boxShadow: isActive ? "0 8px 20px rgba(0,0,0,0.08)" : "none"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                        <span
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: l.color,
                            color: "#ffffff",
                            fontSize: "0.85rem",
                            fontWeight: "800",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          }}
                        >
                          {l.step}
                        </span>
                        <div>
                          <div style={{ fontWeight: "700", fontSize: "0.98rem", color: "#0f172a" }}>
                            {l.title}
                          </div>
                          <div style={{ fontSize: "0.78rem", color: l.color, fontWeight: "600" }}>
                            {l.tech}
                          </div>
                        </div>
                      </div>

                      {l.isHighlight && (
                        <span className="badge-red" style={{ fontSize: "0.68rem" }}>
                          Core Tech
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Layer Detail Card */}
          <div
            style={{
              background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
              color: "#ffffff",
              padding: "36px",
              borderRadius: "24px",
              boxShadow: "0 20px 40px rgba(15, 23, 42, 0.2)",
              position: "relative"
            }}
          >
            <div style={{ fontSize: "0.8rem", color: "#2dd4bf", fontWeight: "800", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "12px" }}>
              LAYER {layersInfo[activeLayer].step} OF 5: {layersInfo[activeLayer].tech}
            </div>

            <h3 style={{ fontSize: "1.8rem", color: "#ffffff", fontWeight: "800", marginBottom: "16px" }}>
              {layersInfo[activeLayer].title}
            </h3>

            <p style={{ color: "#cbd5e1", fontSize: "1.05rem", lineHeight: 1.6, marginBottom: "28px" }}>
              {layersInfo[activeLayer].detail}
            </p>

            {/* Clinical Benefit Highlight */}
            <div
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                borderLeft: "4px solid #dc2626",
                padding: "16px",
                borderRadius: "8px",
                marginBottom: "30px"
              }}
            >
              <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "#fca5a5", marginBottom: "4px", display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle2 size={16} /> Clinical Back Relief Benefit:
              </div>
              <div style={{ fontSize: "0.88rem", color: "#e2e8f0" }}>
                Prevents unnatural spinal curvature during 7-8 hours of continuous sleep, reducing morning back pain stiffness by up to 88%.
              </div>
            </div>

            <button
              onClick={() => onSelectProduct(orthoMattress)}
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
                boxShadow: "0 10px 20px rgba(220, 38, 38, 0.3)"
              }}
            >
              Buy Duropedic Posture Perfect ₹18,499
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
