import React from "react";

export default function Grid() {
  return (
    <div className="min-h-screen bg-bg text-text p-10 space-y-10">

      {/* ========================= */}
      {/* 1. TWO-COLUMN LAYOUT     */}
      {/* ========================= */}
      <section>
        <h2 className="text-2xl font-bold mb-4">1. Two-Column Layout</h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-card border border-border p-6 rounded">
            <h3 className="font-semibold mb-2">Left Section</h3>
            <p className="text-text/70">Useful for side-by-side content.</p>
          </div>

          <div className="bg-card border border-border p-6 rounded">
            <h3 className="font-semibold mb-2">Right Section</h3>
            <p className="text-text/70">Often used for forms or details.</p>
          </div>
        </div>
      </section>

      {/* ========================= */}
      {/* 2. DASHBOARD HEADER GRID */}
      {/* ========================= */}
      <section>
        <h2 className="text-2xl font-bold mb-4">2. Dashboard Header Grid</h2>

        <div className="grid grid-cols-[150px_1fr_2fr] gap-4">
          <div className="bg-card border border-border p-4 rounded">
            Logo / Menu
          </div>

          <div className="bg-card border border-border p-4 rounded">
            Search Bar
          </div>

          <div className="bg-card border border-border p-4 rounded">
            Notifications / Profile
          </div>
        </div>
      </section>

      {/* ========================= */}
      {/* 3. PRODUCT GRID (NESTED) */}
      {/* ========================= */}
      <section>
        <h2 className="text-2xl font-bold mb-4">3. Product Cards Grid</h2>

        <div className="grid grid-cols-4 gap-4">

          {/* Featured Header (Spanning Columns) */}
          <div className="col-span-4 bg-card border border-border p-4 rounded">
            <h3 className="font-semibold">Featured Products</h3>
          </div>

          {/* Left Highlight Box (spans 2 columns) */}
          <div className="col-span-2 bg-card border border-border p-6 rounded">
            <h3 className="font-semibold mb-2">Special Offer</h3>

            {/* Nested Grid inside a card */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-bg border border-border rounded p-3">Item A</div>
              <div className="bg-bg border border-border rounded p-3">Item B</div>
            </div>
          </div>

          {/* Regular Product Cards */}
          <div className="bg-card border border-border p-4 rounded">Product 3</div>
          <div className="bg-card border border-border p-4 rounded">Product 4</div>

          <div className="col-span-3 bg-card border border-border p-4 rounded">
            Wide Product Showcase
          </div>

          <div className="bg-card border border-border p-4 rounded">Side Item</div>
        </div>
      </section>

      {/* ========================= */}
      {/* 4. ROW-DEFINED GRID       */}
      {/* ========================= */}
      <section>
        <h2 className="text-2xl font-bold mb-4">4. Page Layout with Row Heights</h2>

        <div className="grid grid-rows-[80px_2fr_100px] gap-4">
          <div className="bg-card border border-border p-4 rounded">Header</div>
          <div className="bg-card border border-border p-4 rounded">Main Content</div>
          <div className="bg-card border border-border p-4 rounded">Footer</div>
        </div>
      </section>

      {/* ========================= */}
      {/* 5. SIDEBAR + CONTENT GRID */}
      {/* ========================= */}
      <section>
        <h2 className="text-2xl font-bold mb-4">5. Sidebar + Content Structure</h2>

        <div className="grid grid-cols-3 grid-rows-3 gap-4">

          {/* Sidebar spanning two rows */}
          <div className="row-span-2 bg-card border border-border p-4 rounded">
            Sidebar Navigation
          </div>

          <div className="bg-card border border-border p-4 rounded">Top Content</div>
          <div className="bg-card border border-border p-4 rounded">Stats</div>

          <div className="bg-card border border-border p-4 rounded">More Info</div>
          <div className="bg-card border border-border p-4 rounded">Updates</div>
        </div>
      </section>
    </div>
  );
}
