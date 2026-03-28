import React from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

function Landing() {
  const navigate = useNavigate();

  const scrollToHow = () => {
    document.getElementById("how-it-works").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="landing-wrapper">

      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="hero-eyebrow">Premium Eyewear Experience</div>

          <h1 className="hero-title">
            Find Your Perfect<br /><span>Frame</span>
          </h1>

          <p className="hero-subtitle">
            Try on hundreds of premium glasses virtually — from the comfort of your home.
          </p>

          <div className="hero-actions">
            <button className="hero-btn-primary" onClick={() => navigate("/login")}>
              Shop Now
            </button>
            <button className="hero-btn-secondary" onClick={scrollToHow}>
              How It Works
            </button>
          </div>
        </div>

        <div className="scroll-indicator" onClick={scrollToHow}>
          <span>Scroll</span>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-section" id="how-it-works">
        <div className="section-eyebrow">The Process</div>
        <h2 className="section-title">How It Works</h2>
        <p className="section-sub">
          Three simple steps to find your perfect pair of glasses.
        </p>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">
              <span className="step-icon">👓</span>
            </div>
            <div className="step-title">Browse Frames</div>
            <div className="step-desc">
              Explore our curated collection of premium eyewear across all styles and price ranges.
            </div>
          </div>

          <div className="step-card">
            <div className="step-number">
              <span className="step-icon">🤳</span>
            </div>
            <div className="step-title">Virtual Try-On</div>
            <div className="step-desc">
              Use your camera and our AI-powered try-on to see exactly how each frame looks on your face.
            </div>
          </div>

          <div className="step-card">
            <div className="step-number">
              <span className="step-icon">🛒</span>
            </div>
            <div className="step-title">Add to Cart</div>
            <div className="step-desc">
              Loved what you see? Save your favourite frames to cart and order with confidence.
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY FITFRAME ── */}
      <section className="why-section">
        <div className="section-eyebrow">Why FitFrame</div>
        <h2 className="section-title">Built for You</h2>
        <p className="section-sub">
          Everything you need to find the perfect glasses — no guesswork, no returns.
        </p>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrap">🤖</div>
            <div className="feature-title">AI-Powered Try-On</div>
            <div className="feature-desc">
              Our MediaPipe-based face tracking overlays glasses on your face in real time — no app download needed.
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrap">💎</div>
            <div className="feature-title">Premium Collection</div>
            <div className="feature-desc">
              Handpicked frames across aviators, rectangles, rounds and more — starting from just ₹1,999.
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrap">⚡</div>
            <div className="feature-title">Instant & Easy</div>
            <div className="feature-desc">
              No measurements, no store visits. Sign up, try on, and save your favourites in under 2 minutes.
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <h2 className="cta-title">Ready to Find Your<br /><span>Perfect Frame?</span></h2>
        <p className="cta-sub">Join thousands of happy customers who found their style with FitFrame.</p>
        <button className="cta-btn" onClick={() => navigate("/login")}>
          Get Started Free
        </button>
      </section>

      {/* ── FOOTER ── */}
      <footer className="landing-footer">
  <div className="footer-logo">Fit<span>Frame</span></div>
  <div className="footer-copy">© 2025 FitFrame. All rights reserved.</div>
</footer>

    </div>
  );
}

export default Landing;