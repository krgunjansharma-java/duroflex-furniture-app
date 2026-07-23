import React, { useState } from "react";
import { ChevronDown, HelpCircle, ShieldCheck } from "lucide-react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "How does the Duroflex 100 Nights Free Trial work?",
      a: "Our 100 Nights Free Trial allows you to test your Duroflex mattress in the comfort of your own bedroom for 100 consecutive nights. If you are not completely satisfied with your sleep comfort, we will arrange a free pickup and provide a 100% full refund with zero hidden fees."
    },
    {
      q: "What makes Duropedic 5-Zone technology doctor recommended?",
      a: "Duropedic is tested and certified by doctors at the National Health Academy. It divides the mattress into 5 target support zones corresponding to your head, shoulders, lumbar spine, knees, and ankles. This maintains your spine in natural neutral alignment and eliminates pressure points."
    },
    {
      q: "How do I claim my 10-Year Warranty?",
      a: "Every Duroflex mattress comes with an official digital warranty card. Simply register your purchase on our website or call customer care (1800 108 5008). In the rare event of sagging or defect, our technician will inspect and repair or replace your mattress."
    },
    {
      q: "Can I order a custom size mattress for my wooden bed frame?",
      a: "Yes! Duroflex provides custom mattress sizing down to the exact inch. Simply choose 'Custom Size' on the product configurator or visit any nearby Duroflex Experience Center."
    },
    {
      q: "How is the LiveIn Bed-in-a-Box delivered and unboxed?",
      a: "LiveIn mattresses are compressed and vacuum sealed into a compact easy-to-carry box. Once delivered to your door, unbox it onto your bed frame, snip open the protective plastic wrap, and watch it expand to full shape within 2-4 hours."
    }
  ];

  return (
    <section style={{ padding: "70px 0", background: "#f8fafc" }}>
      <div className="container" style={{ maxWidth: "860px" }}>
        
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span className="badge-teal" style={{ marginBottom: "10px" }}>GOT QUESTIONS?</span>
          <h2 style={{ fontSize: "2.2rem", fontWeight: "800", color: "#0f172a" }}>
            Frequently Asked Questions
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                style={{
                  background: "#ffffff",
                  borderRadius: "16px",
                  border: isOpen ? "2px solid #dc2626" : "1px solid #e2e8f0",
                  overflow: "hidden",
                  transition: "all 0.25s"
                }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  style={{
                    width: "100%",
                    padding: "20px 24px",
                    background: "none",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    textAlign: "left",
                    fontWeight: "700",
                    fontSize: "1.05rem",
                    color: "#0f172a"
                  }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={20}
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s",
                      color: isOpen ? "#dc2626" : "#64748b"
                    }}
                  />
                </button>

                {isOpen && (
                  <div style={{ padding: "0 24px 20px 24px", color: "#475569", fontSize: "0.95rem", lineHeight: 1.6, borderTop: "1px solid #f1f5f9", paddingTop: "14px" }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
