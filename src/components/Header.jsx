import React, { useState } from "react";
import {
  ShoppingBag,
  Heart,
  Search,
  MapPin,
  Sparkles,
  PhoneCall,
  Menu,
  X,
  ShieldCheck,
  Stethoscope,
  ChevronDown
} from "lucide-react";

export default function Header({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenStoreLocator,
  onOpenQuiz,
  onSelectCategory,
  onSelectProduct,
  products = []
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const filteredProducts = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 900, background: "#ffffff", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
      {/* Top Announcement Bar */}
      <div
        style={{
          background: "linear-gradient(90deg, #0f172a 0%, #1e293b 100%)",
          color: "#ffffff",
          padding: "8px 0",
          fontSize: "0.82rem",
          fontWeight: "500"
        }}
      >
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(220, 38, 38, 0.2)", color: "#fca5a5", padding: "2px 10px", borderRadius: "12px", fontSize: "0.75rem", fontWeight: "700" }}>
              <Sparkles size={12} /> FESTIVAL SALE
            </span>
            <span>Up to ₹1500 Instant Discount using HDFC/ICICI Cards | 100 Nights Free Trial</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "20px", fontSize: "0.8rem", color: "#cbd5e1" }}>
            <button
              onClick={onOpenStoreLocator}
              style={{ background: "none", color: "#cbd5e1", display: "flex", alignItems: "center", gap: "5px", padding: 0 }}
            >
              <MapPin size={14} style={{ color: "#dc2626" }} /> Find Store
            </button>
            <a href="tel:18001085008" style={{ display: "flex", alignItems: "center", gap: "5px", color: "#cbd5e1" }}>
              <PhoneCall size={14} style={{ color: "#0d9488" }} /> 1800 108 5008
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Navigation */}
      <div className="container" style={{ padding: "16px 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
        
        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ display: "none", background: "none", color: "#0f172a", fontSize: "1.5rem" }}
          aria-label="Toggle Navigation Menu"
          className="mobile-menu-btn"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Brand Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }} onClick={() => onSelectCategory("all")}>
          <div style={{ background: "#dc2626", color: "#ffffff", fontWeight: "800", fontSize: "1.4rem", padding: "4px 10px", borderRadius: "8px", letterSpacing: "-0.5px", display: "flex", alignItems: "center", gap: "4px" }}>
            duroflex
            <span style={{ fontSize: "0.6rem", background: "#ffffff", color: "#dc2626", padding: "1px 4px", borderRadius: "3px", textTransform: "uppercase" }}>Sleep</span>
          </div>
        </div>

        {/* Category Navigation */}
        <nav style={{ display: "flex", alignItems: "center", gap: "28px", fontWeight: "600", fontSize: "0.95rem" }}>
          <button onClick={() => onSelectCategory("all")} style={{ background: "none", color: "#0f172a", fontWeight: "600" }}>
            Home
          </button>
          <button onClick={() => onSelectCategory("mattresses")} style={{ background: "none", color: "#475569", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
            Mattresses
          </button>
          <button onClick={() => onSelectCategory("recliners")} style={{ background: "none", color: "#475569", fontWeight: "600" }}>
            Recliners
          </button>
          <button onClick={() => onSelectCategory("sofas")} style={{ background: "none", color: "#475569", fontWeight: "600" }}>
            Sofas
          </button>
          <button onClick={() => onSelectCategory("pillows")} style={{ background: "none", color: "#475569", fontWeight: "600" }}>
            Pillows & Bedding
          </button>
        </nav>

        {/* Search Bar & Action Buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          
          {/* Interactive Doctor Sleep Quiz Button */}
          <button
            onClick={onOpenQuiz}
            style={{
              background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
              color: "#ffffff",
              padding: "8px 14px",
              borderRadius: "20px",
              fontSize: "0.82rem",
              fontWeight: "700",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              boxShadow: "0 4px 12px rgba(13, 148, 136, 0.25)"
            }}
          >
            <Stethoscope size={16} /> Mattress Finder Quiz
          </button>

          {/* Search Trigger */}
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", background: "#f1f5f9", borderRadius: "20px", padding: "6px 14px", width: "220px" }}>
              <Search size={16} style={{ color: "#64748b", marginRight: "6px" }} />
              <input
                type="text"
                placeholder="Search mattresses, recliners..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                style={{ border: "none", background: "transparent", outline: "none", fontSize: "0.85rem", width: "100%" }}
              />
            </div>

            {/* Live Search Dropdown */}
            {isSearchOpen && searchQuery.trim().length > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: "115%",
                  right: 0,
                  width: "320px",
                  background: "#ffffff",
                  borderRadius: "14px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                  padding: "12px",
                  zIndex: 999
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "0.75rem", color: "#64748b", fontWeight: "700" }}>
                  <span>SEARCH RESULTS ({filteredProducts.length})</span>
                  <button onClick={() => setIsSearchOpen(false)} style={{ background: "none", color: "#dc2626" }}>Close</button>
                </div>

                {filteredProducts.length === 0 ? (
                  <p style={{ fontSize: "0.85rem", color: "#94a3b8", padding: "10px 0", textAlign: "center" }}>No products found for "{searchQuery}"</p>
                ) : (
                  filteredProducts.map((prod) => (
                    <div
                      key={prod.id}
                      onClick={() => {
                        onSelectProduct(prod);
                        setIsSearchOpen(false);
                      }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        padding: "8px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        transition: "background 0.2s"
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <img src={prod.image} alt={prod.name} style={{ width: "40px", height: "40px", borderRadius: "6px", objectFit: "cover" }} />
                      <div>
                        <div style={{ fontWeight: "700", fontSize: "0.85rem", color: "#0f172a" }}>{prod.name}</div>
                        <div style={{ fontSize: "0.75rem", color: "#dc2626", fontWeight: "700" }}>₹{prod.basePrice.toLocaleString("en-IN")}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Cart Icon Drawer Trigger */}
          <button
            onClick={onOpenCart}
            style={{
              position: "relative",
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "50%",
              width: "42px",
              height: "42px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0f172a"
            }}
            aria-label="View Shopping Cart"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-4px",
                  right: "-4px",
                  background: "#dc2626",
                  color: "#ffffff",
                  fontSize: "0.7rem",
                  fontWeight: "800",
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

        </div>
      </div>
    </header>
  );
}
