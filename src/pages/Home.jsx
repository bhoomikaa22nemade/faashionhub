import React from "react";
import Advertise from "../components/Advertise";
import "../App.css";

import banner1 from "../assets/banner1.png";
import banner2 from "../assets/banner2.png";
import banner3 from "../assets/banner3.png";
import banner4 from "../assets/banner4.png";

function Home() {
  return (
    <div className="home">
      <Advertise />

      <div
        id="fashionCarousel"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="4000"
        data-bs-pause="false"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#fashionCarousel"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#fashionCarousel"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#fashionCarousel"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={banner1} className="d-block w-100 carousel-img" alt="Women's Fashion" />
          </div>
          <div className="carousel-item">
            <img src={banner2} className="d-block w-100 carousel-img" alt="Men's Collection" />
          </div>
          <div className="carousel-item">
            <img src={banner3} className="d-block w-100 carousel-img" alt="Sale Banner" />
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#fashionCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#fashionCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <section className="about-section">
        <h2>
          About <span>Fashion Hub</span>
        </h2>
        <div className="about-content">
          <p>
            Welcome to <strong>Fashion Hub</strong> — your ultimate destination
            for style, comfort, and confidence. We believe fashion is not just
            about clothing, but about expressing who you are. Whether you love
            classic elegance, trendy casuals, or bold modern designs — Fashion
            Hub has something just for you.
          </p>

          <p>
            Our curated collections for <strong>Men</strong> and{" "}
            <strong>Women</strong> blend premium quality fabrics, timeless
            craftsmanship, and everyday versatility. From cozy hoodies to
            stunning ethnic wear, we bring you fashion that inspires.
          </p>

          <p>
            <em>Fashion Hub — redefining everyday style with elegance and heart.</em>
          </p>
        </div>
      </section>

      <section className="ad-image-section">
        <img src={banner4} alt="Ad Banner" className="ad-banner-img" />
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-right">
            <a href="https://www.facebook.com" className="bi bi-facebook"></a>
            <a href="https://www.instagram.com" className="bi bi-instagram"></a>
            <a href="https://www.twitter.com" className="bi bi-twitter"></a>
            <a href="https://www.pinterest.com" className="bi bi-pinterest"></a>
          </div>

          <div className="footer-center">
            <p>© 2025 <strong>Fashion Hub</strong>. All Rights Reserved.</p>
          </div>

          <div className="footer-left">
            <p><i className="bi bi-geo-alt"></i> Bandra West, Mumbai - 400050</p>
            <p><i className="bi bi-telephone"></i> +91 98765 43210</p>
            <p><i className="bi bi-envelope"></i> support@fashionhub.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
