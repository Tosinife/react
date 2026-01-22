import React, { useState, useEffect } from 'react';

export default function PromoBanner() {
  const promoMessages = [
    "Free shipping on orders over $150",
    "New arrivals just dropped",
    "Shop sustainable fashion",
    "Returns extended to 60 days"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % promoMessages.length);
        setIsAnimating(false);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, [promoMessages.length]);

  return (
    <div className="w-full bg-black text-white">
      {/* Promo Banner */}
      <div className="relative h-10 flex items-center justify-center overflow-hidden">
        <div
          className={`text-xs sm:text-sm font-light tracking-wide transition-all duration-300 ${
            isAnimating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >
          {promoMessages[currentIndex]}
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Left - Menu */}
            <button className="flex items-center space-x-1 hover:opacity-70">
              <span className="text-sm">☰</span>
            </button>

            {/* Center - Logo */}
            <div className="absolute left-1/2 transform -translate-x-1/2">
              <h1 className="text-xl font-light tracking-widest">REFORMATION</h1>
            </div>

            {/* Right - Icons */}
            <div className="flex items-center space-x-4">
              <button className="hover:opacity-70">
                <span className="text-lg">🔍</span>
              </button>
              <button className="hover:opacity-70">
                <span className="text-lg">👤</span>
              </button>
              <button className="hover:opacity-70">
                <span className="text-lg">🛍️</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Demo Content Below */}
      <div className="bg-white text-black p-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-light mb-4">Demo Content</h2>
          <p className="text-gray-600">
            The promo banner above rotates through messages every 3 seconds with a smooth fade animation.
          </p>
        </div>
      </div>
    </div>
  );
}