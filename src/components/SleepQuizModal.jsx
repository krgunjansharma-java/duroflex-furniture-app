import React, { useState } from "react";
import { X, ArrowRight, ArrowLeft, Stethoscope, Sparkles, CheckCircle2, RotateCw } from "lucide-react";
import { SLEEP_QUIZ_QUESTIONS } from "../data/products";

export default function SleepQuizModal({ isOpen, onClose, products = [], onSelectProduct }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  if (!isOpen) return null;

  const currentQ = SLEEP_QUIZ_QUESTIONS[currentStep];

  const handleSelectOption = (qId, option) => {
    const updated = { ...answers, [qId]: option };
    setAnswers(updated);

    if (currentStep < SLEEP_QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setIsCompleted(false);
  };

  // Logic to determine best recommended product
  const getRecommendation = () => {
    const primaryNeed = answers["primary_need"]?.recommendedSubcategory;
    if (primaryNeed === "airboost") {
      return products.find((p) => p.id === "airboost-610-ai-pro") || products[0];
    }
    if (primaryNeed === "livein") {
      return products.find((p) => p.id === "livein-rollpack-mattress") || products[0];
    }
    // Default best orthopedic
    return products.find((p) => p.id === "duropedic-posture-perfect") || products[0];
  };

  const recProduct = getRecommendation();

  return (
    <div className="modal-overlay animate-fade-in">
      <div
        style={{
          background: "#ffffff",
          width: "100%",
          maxWidth: "650px",
          borderRadius: "24px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
          overflow: "hidden",
          position: "relative"
        }}
      >
        {/* Modal Header */}
        <div style={{ background: "linear-gradient(90deg, #0f172a 0%, #1e293b 100%)", color: "#ffffff", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ background: "#dc2626", padding: "8px", borderRadius: "10px", color: "#ffffff" }}>
              <Stethoscope size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: "1.15rem", fontWeight: "800", color: "#ffffff" }}>Doctor Sleep Assistant</h3>
              <div style={{ fontSize: "0.78rem", color: "#2dd4bf" }}>Find your 99% match mattress in 30 seconds</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", color: "#94a3b8", fontSize: "1.2rem" }}>
            <X size={22} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "32px 28px" }}>
          {!isCompleted ? (
            <div>
              {/* Progress Bar */}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "#64748b", fontWeight: "700", marginBottom: "8px" }}>
                <span>QUESTION {currentStep + 1} OF {SLEEP_QUIZ_QUESTIONS.length}</span>
                <span>{Math.round(((currentStep + 1) / SLEEP_QUIZ_QUESTIONS.length) * 100)}% Completed</span>
              </div>
              <div style={{ width: "100%", height: "6px", background: "#e2e8f0", borderRadius: "3px", marginBottom: "28px", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${((currentStep + 1) / SLEEP_QUIZ_QUESTIONS.length) * 100}%`,
                    height: "100%",
                    background: "linear-gradient(90deg, #dc2626 0%, #0d9488 100%)",
                    transition: "width 0.3s"
                  }}
                />
              </div>

              {/* Question Title */}
              <h2 style={{ fontSize: "1.4rem", fontWeight: "800", color: "#0f172a", marginBottom: "24px" }}>
                {currentQ.question}
              </h2>

              {/* Options Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                {currentQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(currentQ.id, opt)}
                    style={{
                      padding: "18px 16px",
                      borderRadius: "16px",
                      background: "#f8fafc",
                      border: "2px solid #e2e8f0",
                      textAlign: "left",
                      cursor: "pointer",
                      transition: "all 0.2s"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#dc2626";
                      e.currentTarget.style.background = "#fef2f2";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#e2e8f0";
                      e.currentTarget.style.background = "#f8fafc";
                    }}
                  >
                    <div style={{ fontWeight: "700", fontSize: "1rem", color: "#0f172a", marginBottom: "4px" }}>
                      {opt.label}
                    </div>
                    {opt.tag && <span className="badge-teal" style={{ fontSize: "0.68rem" }}>{opt.tag}</span>}
                  </button>
                ))}
              </div>

              {/* Back Button */}
              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  style={{ marginTop: "24px", background: "none", color: "#64748b", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px" }}
                >
                  <ArrowLeft size={16} /> Back to previous question
                </button>
              )}
            </div>
          ) : (
            /* Recommendation Result View */
            <div className="animate-fade-in" style={{ textAlign: "center" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "#f0fdf4",
                  color: "#166534",
                  border: "1px solid #bbf7d0",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "0.85rem",
                  fontWeight: "800",
                  marginBottom: "16px"
                }}
              >
                <Sparkles size={16} /> 98.4% PERFECT SLEEP MATCH
              </div>

              <h2 style={{ fontSize: "1.6rem", fontWeight: "800", color: "#0f172a", marginBottom: "16px" }}>
                We Recommend: {recProduct.name}
              </h2>

              <div style={{ background: "#f8fafc", borderRadius: "16px", padding: "16px", display: "flex", gap: "16px", alignItems: "center", marginBottom: "24px", textAlign: "left" }}>
                <img src={recProduct.image} alt={recProduct.name} style={{ width: "110px", height: "90px", borderRadius: "12px", objectFit: "cover" }} />
                <div>
                  <div style={{ fontWeight: "700", fontSize: "1.1rem", color: "#0f172a" }}>{recProduct.name}</div>
                  <div style={{ fontSize: "0.82rem", color: "#475569", marginBottom: "6px" }}>{recProduct.tagline}</div>
                  <div style={{ fontSize: "1.2rem", fontWeight: "800", color: "#dc2626" }}>
                    ₹{recProduct.basePrice.toLocaleString("en-IN")}{" "}
                    <span style={{ fontSize: "0.85rem", color: "#94a3b8", textDecoration: "line-through" }}>
                      ₹{recProduct.originalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: "left", marginBottom: "24px" }}>
                <div style={{ fontWeight: "700", fontSize: "0.9rem", color: "#0f172a", marginBottom: "8px" }}>Why it fits your profile:</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.85rem", color: "#475569" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <CheckCircle2 size={16} style={{ color: "#0d9488" }} /> 5-Zone Spine alignment eliminates morning backaches.
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <CheckCircle2 size={16} style={{ color: "#0d9488" }} /> 100 Nights Free Trial ensures complete peace of mind.
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <button
                  onClick={resetQuiz}
                  style={{
                    flex: 1,
                    background: "#f1f5f9",
                    color: "#475569",
                    padding: "14px",
                    borderRadius: "30px",
                    fontWeight: "700"
                  }}
                >
                  Retake Quiz
                </button>
                <button
                  onClick={() => {
                    onSelectProduct(recProduct);
                    onClose();
                  }}
                  style={{
                    flex: 2,
                    background: "#dc2626",
                    color: "#ffffff",
                    padding: "14px",
                    borderRadius: "30px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px"
                  }}
                >
                  View Product Details <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
