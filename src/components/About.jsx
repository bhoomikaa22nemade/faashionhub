import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container">
      <div className="about-box">
        <h1>About <span>Fashion Hub</span></h1>

        <p className="intro">
          <strong>Fashion Hub</strong> is where comfort meets confidence and style meets simplicity.  
          We’re passionate about creating clothing that feels as good as it looks —  
          blending comfort, quality, and fashion-forward design for everyday wear.
        </p>

        <hr className="divider" />

        <h2>For Women</h2>
        <p>
          At <strong>Fashion Hub</strong>, we design for every woman — from cozy days to festive nights.  
          Our women’s collection features:
        </p>
        <ul>
          <li><strong>Casual Wear:</strong> Comfy tops and trendy hoodies perfect for everyday outings.</li>
          <li><strong>Traditional Dresses:</strong> Elegant ethnic wear designed to celebrate grace and culture.</li>
          <li><strong>Kurtis:</strong> Beautifully crafted kurtis that blend modern fashion with timeless tradition.</li>
        </ul>

        <h2>For Men</h2>
        <p>
          Our men’s line combines classic fits with modern aesthetics — designed for those who value comfort and style.  
          Explore:
        </p>
        <ul>
          <li><strong>Shirts:</strong> From casual checks to formal essentials, perfect for every occasion.</li>
          <li><strong>Sweatshirts:</strong> Warm, relaxed, and made for the modern man on the move.</li>
          <li><strong>T-Shirts:</strong> Minimalist yet bold designs for effortless everyday fashion.</li>
        </ul>

        <h2>Our Promise</h2>
        <p>
          Every piece at <strong>Fashion Hub</strong> is crafted with care, using premium materials  
          and modern tailoring techniques — ensuring you look good and feel amazing, wherever you go.
        </p>

       <h2>Contact Us</h2>
<p>
  📍 <strong>Address:</strong> Shop No. 12, La Bella Lifestyle Complex,  
  Linking Road, Bandra West, Mumbai, Maharashtra 400050  
  <br />
  📞 <strong>Phone:</strong> +91 98765 43210  
  <br />
  ✉️ <strong>Email:</strong> contact@fashionhub.in  
  <br />
  📸 <strong>Instagram:</strong> <a href="#">@fashionhub_official</a>
</p>

      </div>
    </div>
  );
}

export default About;

