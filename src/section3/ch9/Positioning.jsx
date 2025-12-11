import React from "react";

export default function Positioning() {
  return (
    <div className="min-h-screen bg-gray-50 p-10 space-y-12">

      {/* -------------------------------------------------- */}
      {/* SECTION 1: STATIC */}
      {/* -------------------------------------------------- */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">1. Static Position</h2>

        <div className="p-6 bg-white rounded shadow">
          <div className="static bg-blue-400 p-4 text-white rounded">
            Static (Normal Flow)
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* SECTION 2: RELATIVE */}
      {/* -------------------------------------------------- */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">2. Relative Positioning</h2>

        <div className="p-6 bg-white rounded shadow space-y-4 h-48">

          <div className="relative bg-blue-400 w-40 h-20 text-white flex items-center justify-center rounded">
            Normal Position
          </div>

          <div className="relative top-4 left-6 bg-red-400 w-40 h-20 text-white flex items-center justify-center rounded">
            Moved (top:4, left:6)
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* SECTION 3: ABSOLUTE WITHOUT RELATIVE PARENT */}
      {/* -------------------------------------------------- */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">
          3. Absolute (No Relative Parent)
        </h2>

        <div className="p-6 bg-white rounded shadow h-48 relative">
          <div className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded">
            I attach to the PAGE
          </div>

          <div className="bg-blue-300 p-4 rounded mt-12">
            Normal Box
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* SECTION 4: ABSOLUTE WITH RELATIVE PARENT */}
      {/* -------------------------------------------------- */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">
          4. Absolute (Inside Relative Parent)
        </h2>

        <div className="relative p-6 bg-white rounded shadow h-48">
          <div className="absolute top-4 right-4 bg-green-500 text-white p-2 rounded">
            Positioned inside parent
          </div>

          <div className="bg-blue-300 p-4 mt-12 rounded">
            Normal Box
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* SECTION 5: ICON + BADGE */}
      {/* -------------------------------------------------- */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">5. Badge Example (Absolute)</h2>

        <div className="relative w-16 h-16 bg-gray-300 rounded-lg flex items-center justify-center mx-auto shadow">
          <span className="text-2xl">🔔</span>

          <div className="absolute top-0 right-0 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full shadow">
            5
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* SECTION 6: FIXED */}
      {/* -------------------------------------------------- */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">6. Fixed Positioning</h2>

        <div className="min-h-[300px] bg-white p-6 rounded shadow relative">
          <div className="fixed top-4 left-4 bg-yellow-400 p-3 shadow-lg rounded">
            I stay on the screen
          </div>

          <p className="mt-40">Scroll down… I won’t move.</p>
          <div className="h-[300px]"></div>
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* SECTION 7: STICKY */}
      {/* -------------------------------------------------- */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">7. Sticky Positioning</h2>

        <div className="h-[400px] overflow-y-scroll bg-white p-4 rounded shadow">

          <div className="sticky top-0 bg-teal-500 text-white p-3 rounded shadow">
            I stick to the top while scrolling
          </div>

          <div className="h-[800px] bg-gray-100 mt-4 p-4 rounded">
            Scroll to see sticky effect.
          </div>
        </div>
      </section>

    </div>
  );
}