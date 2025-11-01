import React, { useState, useEffect } from "react";

function Advertise() {
  const [saleText, setSaleText] = useState("✨ Big Sale Coming Soon — Up to 50% Off! ✨");

  const ads = [
    "🎀 Flat 30% on Women’s Wear!",
    "🛍️ New Collection Dropping Soon!",
    "✨ Big Sale Coming Soon — Up to 50% Off! ✨",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSaleText((prev) => {
        const currentIndex = ads.indexOf(prev);
        const nextIndex = (currentIndex + 1) % ads.length;
        return ads[nextIndex];
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="advertise-banner">
      <div className="scrolling-text">
        <h2>{saleText}</h2>
      </div>
    </div>
  );
}

export default Advertise;





