import React from "react";

const Card = ({ title, children }) => (
  <section className="bg-card border border-border rounded-xl shadow p-6 space-y-4">
    <h2 className="text-2xl font-semibold">{title}</h2>
    {children}
  </section>
);

export default function Animations() {
  return (
    <div className="min-h-screen bg-bg text-text p-10 space-y-16">

      {/* Page Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Tailwind Animation Playground</h1>
        <p className="text-text/70">All examples adapt perfectly to light & dark theme.</p>
      </div>

      {/* -------------------------------------------------- */}
      {/* 1. BASIC TRANSITION */}
      {/* -------------------------------------------------- */}
      <Card title="1. Basic Transition">
        <button className="px-6 py-3 bg-text text-bg rounded hover:bg-text/80 transition-all duration-300">
          Hover Me
        </button>
      </Card>

      {/* -------------------------------------------------- */}
      {/* 2. DELAY & TIMING */}
      {/* -------------------------------------------------- */}
      <Card title="2. Delay & Timing">
        <button className="px-6 py-3 bg-text text-bg rounded hover:scale-110 transition-all duration-500 delay-200 ease-out">
          Scale With Delay
        </button>
      </Card>

      {/* -------------------------------------------------- */}
      {/* 3. TRANSITION MULTIPLE PROPERTIES */}
      {/* -------------------------------------------------- */}
      <Card title="3. Transition Multiple Properties">
        <div className="w-24 h-24 bg-text/30 rounded hover:bg-text hover:rotate-6 hover:scale-105 transition-all duration-500"></div>
      </Card>

      {/* -------------------------------------------------- */}
      {/* 4. ANIMATE-SPIN */}
      {/* -------------------------------------------------- */}
      <Card title="4. animate-spin">
        <div className="w-12 h-12 border-4 border-border border-t-text rounded-full animate-spin mx-auto"></div>
      </Card>

      {/* -------------------------------------------------- */}
      {/* 5. ANIMATE-BOUNCE */}
      {/* -------------------------------------------------- */}
      <Card title="5. animate-bounce">
        <div className="text-5xl animate-bounce text-center">⬇️</div>
      </Card>

      {/* -------------------------------------------------- */}
      {/* 6. ANIMATE-PULSE */}
      {/* -------------------------------------------------- */}
      <Card title="6. animate-pulse">
        <div className="w-full h-12 bg-border rounded animate-pulse"></div>
      </Card>

      {/* -------------------------------------------------- */}
      {/* 7. ANIMATE-PING */}
      {/* -------------------------------------------------- */}
      <Card title="7. animate-ping">
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 bg-text/40 rounded-full animate-ping"></div>
          <div className="absolute inset-0 bg-text rounded-full"></div>
        </div>
      </Card>

      {/* -------------------------------------------------- */}
      {/* 8. Hover Triggered Animation */}
      {/* -------------------------------------------------- */}
      <Card title="8. Hover Triggered Animation">
        <div className="w-24 h-24 bg-text/40 rounded group cursor-pointer">
          <div className="w-full h-full bg-text/70 rounded group-hover:animate-bounce"></div>
        </div>
      </Card>

      {/* -------------------------------------------------- */}
      {/* 9. animate-spin + animate-pulse combo */}
      {/* -------------------------------------------------- */}
      <Card title="9. Combined Animation">
        <div className="flex items-center justify-center gap-6">
          <div className="w-10 h-10 bg-text/60 rounded-full animate-spin"></div>
          <div className="w-10 h-10 bg-text/40 rounded-full animate-pulse"></div>
        </div>
      </Card>

      {/* -------------------------------------------------- */}
      {/* 10. animate-bounce on Hover */}
      {/* -------------------------------------------------- */}
      <Card title="10. Bounce on Hover">
        <button className="px-6 py-3 bg-text text-bg rounded hover:animate-bounce">
          Bounce On Hover
        </button>
      </Card>

    </div>
  );
}
