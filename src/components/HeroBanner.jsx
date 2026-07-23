import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ShieldCheck, Stethoscope, Sparkles, Award, ArrowRight } from "lucide-react";

export default function HeroBanner({ onOpenQuiz, onSelectCategory }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "India's #1 Doctor Recommended Orthopedic Mattress",
      subtitle: "Engineered with 5-Zone Full Body Support technology tested and certified by National Health Academy.",
      badge: "DOCTOR APPROVED TECH",
      badgeIcon: Stethoscope,
      bgGradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0f766e 100%)",
      image: "/images/ortho_mattress.jpg",
      ctaText: "Explore Duropedic",
      ctaCategory: "mattresses"
    },
    {
      id: 2,
      title: "Avalon Motorized Power Recliners",
      subtitle: "Indulge in plush ergonomic comfort with one-touch electric recline and built-in fast USB charging.",
      badge: "LUXURY COMFORT",
      badgeIcon: Sparkles,
      bgGradient: "linear-gradient(135deg, #18181b 0%, #27272a 60%, #991b1b 100%)",
      image: "/images/recliner.jpg",
      ctaText: "Shop Recliners",
      ctaCategory: "recliners"
    },
    {
      id: 3,
      title: "LiveIn Bed-in-a-Box Roll Pack Mattress",
      subtitle: "100-Nights Free Trial | Unroll pure comfort right at your doorstep in 3 effortless steps.",
      badge: "BEST SELLER",
      badgeIcon: Award,
      bgGradient: "linear-gradient(135deg, #0b132b 0%, #1c2541 60%, #0d9488 100%)",
      image: "/images/sofa.jpg",
      ctaText: "Shop LiveIn",
      ctaCategory: "mattresses"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];
  const BadgeIconComponent = slide.badgeIcon;

  return (
    <div style={{ position: "relative", overflow: "hidden", background: slide.bgGradient, color: "#ffffff", padding: "60px 0", transition: "background 0.8s ease" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center" }}>
        
        {/* Left Banner Text Content */}
        <div className="animate-fade-in" key={slide.id} style={{ zIndex: 2 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#6ee7b7",
              padding: "6px 14px",
              borderRadius: "20px",
              fontSize: "0.8rem",
              fontWeight: "700",
              marginBottom: "20px",
              letterSpacing: "0.05em"
            }}
          >
            <BadgeIconComponent size={14} /> {slide.badge}
          </div>

          <h1 style={{ fontSize: "2.8rem", lineHeight: 1.15, fontWeight: "800", marginBottom: "18px", color: "#ffffff" }}>
            {slide.title}
          </h1>

          <p style={{ fontSize: "1.1rem", color: "#cbd5e1", marginBottom: "30px", maxWidth: "520px" }}>
            {slide.subtitle}
          </p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
            <button
              onClick={() => onSelectCategory(slide.ctaCategory)}
              style={{
                background: "#dc2626",
                color: "#ffffff",
                padding: "14px 28px",
                borderRadius: "30px",
                fontWeight: "700",
                fontSize: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 10px 25px rgba(220, 38, 38, 0.4)"
              }}
            >
              {slide.ctaText} <ArrowRight size={18} />
            </button>

            <button
              onClick={onOpenQuiz}
              style={{
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(10px)",
                color: "#ffffff",
                border: "1px solid rgba(255,255,255,0.3)",
                padding: "14px 24px",
                borderRadius: "30px",
                fontWeight: "700",
                fontSize: "0.95rem",
                display: "flex",
                alignItems: "center",
                gap: "8px"
              }}
            >
              <Stethoscope size={18} style={{ color: "#2dd4bf" }} /> Find Your Mattress
            </button>
          </div>

          {/* Quick Metrics */}
          <div style={{ display: "flex", gap: "28px", marginTop: "40px", borderTop: "1px solid rgba(255,255,255,0.15)", paddingTop: "20px" }}>
            <div>
              <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#ffffff" }}>50,000+</div>
              <div style={{ fontSize: "0.78rem", color: "#94a3b8" }}>5-Star Doctor Reviews</div>
            </div>
            <div>
              <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#ffffff" }}>100 Nights</div>
              <div style={{ fontSize: "0.78rem", color: "#94a3b8" }}>Risk-Free Trial</div>
            </div>
            <div>
              <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#ffffff" }}>10 Years</div>
              <div style={{ fontSize: "0.78rem", color: "#94a3b8" }}>Manufacturer Warranty</div>
            </div>
          </div>
        </div>

        {/* Right Product Image Spotlight */}
        <div style={{ position: "relative", textAlign: "center" }}>
          <div
            style={{
              position: "relative",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
              border: "4px solid rgba(255,255,255,0.15)"
            }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              style={{ width: "100%", height: "380px", objectFit: "cover", display: "block" }}
            />
          </div>

          {/* Floating Technology Tag */}
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              left: "20px",
              background: "rgba(15, 23, 42, 0.85)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.2)",
              padding: "10px 16px",
              borderRadius: "14px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              color: "#ffffff",
              fontSize: "0.82rem"
            }}
          >
            <ShieldCheck size={20} style={{ color: "#2dd4bf" }} />
            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: "700" }}>National Health Academy</div>
              <div style={{ fontSize: "0.72rem", color: "#94a3b8" }}>Tested & Recommended Tech</div>
            </div>
          </div>
        </div>

      </div>

      {/* Slider Indicators */}
      <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "30px" }}>
        {slides.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setCurrentSlide(idx)}
            style={{
              width: idx === currentSlide ? "32px" : "10px",
              height: "10px",
              borderRadius: "5px",
              background: idx === currentSlide ? "#dc2626" : "rgba(255,255,255,0.3)",
              transition: "all 0.3s"
            }}
          />
        ))}
      </div>
    </div>
  );
}
