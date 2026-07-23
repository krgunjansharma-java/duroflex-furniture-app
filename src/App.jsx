import React, { useState } from "react";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import TrustBadges from "./components/TrustBadges";
import LayerExploder from "./components/LayerExploder";
import ProductCatalog from "./components/ProductCatalog";
import ProductDetailModal from "./components/ProductDetailModal";
import SleepQuizModal from "./components/SleepQuizModal";
import StoreLocatorModal from "./components/StoreLocatorModal";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import ReviewsSection from "./components/ReviewsSection";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";

import { PRODUCTS } from "./data/products";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [wishlist, setWishlist] = useState(["duropedic-posture-perfect"]);
  const [cart, setCart] = useState([
    {
      ...PRODUCTS[0],
      quantity: 1,
      price: PRODUCTS[0].basePrice,
      selectedSize: PRODUCTS[0].sizes[1],
      selectedThickness: "6 Inch"
    }
  ]);

  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isStoreLocatorOpen, setIsStoreLocatorOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductDetail, setSelectedProductDetail] = useState(null);

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutSummary, setCheckoutSummary] = useState({});

  // Handlers
  const handleToggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter((id) => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  const handleAddToCart = (product, customConfig = null) => {
    const size = customConfig?.selectedSize || product.sizes?.[1] || product.sizes?.[0];
    const priceMultiplier = size?.priceMultiplier || 1;
    const itemPrice = customConfig?.price || Math.round(product.basePrice * priceMultiplier);
    const thickness = customConfig?.selectedThickness || product.thicknesses?.[0] || "";

    const existingIndex = cart.findIndex(
      (item) => item.id === product.id && item.selectedSize?.label === size?.label
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      setCart(updated);
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
          price: itemPrice,
          selectedSize: size,
          selectedThickness: thickness
        }
      ]);
    }

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (index, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
    } else {
      const updated = [...cart];
      updated[index].quantity = newQty;
      setCart(updated);
    }
  };

  const handleRemoveItem = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const handleProceedToCheckout = (summary) => {
    setCheckoutSummary(summary);
    setIsCheckoutOpen(true);
  };

  const handleBuyNow = (product) => {
    handleAddToCart(product);
    const subtotal = (product.price || product.basePrice);
    setCheckoutSummary({ subtotal, discount: 0, finalTotal: subtotal });
    setIsCheckoutOpen(true);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      {/* Header */}
      <Header
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenStoreLocator={() => setIsStoreLocatorOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          const el = document.getElementById("catalog");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
        onSelectProduct={(p) => setSelectedProductDetail(p)}
        products={PRODUCTS}
      />

      {/* Hero Banner Carousel */}
      <HeroBanner
        onOpenQuiz={() => setIsQuizOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          const el = document.getElementById("catalog");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Trust Badges Bar */}
      <TrustBadges />

      {/* Product Catalog Grid */}
      <ProductCatalog
        products={PRODUCTS}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onSelectProduct={(p) => setSelectedProductDetail(p)}
        onAddToCart={(p) => handleAddToCart(p)}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Interactive 5-Zone Layer Exploder */}
      <LayerExploder
        products={PRODUCTS}
        onSelectProduct={(p) => setSelectedProductDetail(p)}
      />

      {/* Verified Reviews & Doctor Quotes */}
      <ReviewsSection />

      {/* FAQs */}
      <FaqSection />

      {/* Footer */}
      <Footer
        onOpenStoreLocator={() => setIsStoreLocatorOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          const el = document.getElementById("catalog");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProductDetail}
        isOpen={!!selectedProductDetail}
        onClose={() => setSelectedProductDetail(null)}
        onAddToCart={(p) => handleAddToCart(p, p)}
        onBuyNow={(p) => handleBuyNow(p)}
      />

      <SleepQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(p) => setSelectedProductDetail(p)}
      />

      <StoreLocatorModal
        isOpen={isStoreLocatorOpen}
        onClose={() => setIsStoreLocatorOpen(false)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        summary={checkoutSummary}
        onClearCart={() => setCart([])}
      />

    </div>
  );
}
