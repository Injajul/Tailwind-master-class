import React from "react";

export default function ThemeDemoCard() {
  return (
    <div className="min-h-screen bg-bg text-text flex items-center justify-center p-8 relative overflow-hidden">

      {/* Decorative blob using theme text color (soft) */}
      <div className="
        absolute w-72 h-72 
        bg-text/10 
        rounded-full blur-3xl 
        -top-20 -right-16 pointer-events-none
      "></div>

      {/* Second blob using card color */}
      <div className="
        absolute w-64 h-64 
        bg-card/30 
        rounded-full blur-2xl 
        -bottom-24 -left-10 pointer-events-none
      "></div>

      {/* Card */}
      <div className="
        relative bg-card border border-border 
        rounded-xl shadow-lg p-6 w-full max-w-sm 
        backdrop-blur-sm
      ">
        
        {/* Badge */}
        <span className="
          absolute top-4 right-4 px-3 py-1 
          bg-text/10 text-text 
          text-sm rounded-full font-medium
        ">
          Live Theme
        </span>

        {/* Title */}
        <h1 className="text-2xl font-bold mb-3 text-text">
          Theme Showcase
        </h1>

        {/* Description */}
        <p className="text-text/70 text-base leading-relaxed mb-6">
          This card adapts entirely to your <span className="font-medium text-text">@theme</span> 
          color system. Switch dark or light mode and all colors update instantly.
        </p>

        {/* Feature List */}
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-text rounded-full"></span>
            <p className="text-text/80">Dynamic theme variables</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-text rounded-full"></span>
            <p className="text-text/80">Adaptive shadows & borders</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-text rounded-full"></span>
            <p className="text-text/80">Responsive hover & active states</p>
          </div>
        </div>

        {/* Button */}
        <button
          className="
            w-full py-3 rounded-lg 
            bg-text text-bg font-medium
            shadow hover:shadow-lg 
            hover:bg-text/90 active:bg-text/70
            transition-all duration-200
          "
        >
          Explore Theme
        </button>

      </div>
    </div>
  );
}
