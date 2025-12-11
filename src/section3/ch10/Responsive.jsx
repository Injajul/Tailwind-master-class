import React from "react";

export default function Responsive() {
  return (
    <div className="min-h-screen bg-gray-50 p-10 space-y-16">
      {/* -------------------------------------------------- */}
      {/* SECTION 1: RESPONSIVE TEXT SIZE */}
      {/* -------------------------------------------------- */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">1. Responsive Text Size</h2>

        <div className="bg-white p-6 rounded shadow text-center">
          <p className="text-lg sm:text-xl md:text-2xl lg:text-4xl font-semibold">
            This text grows with screen size
          </p>
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* SECTION 2: RESPONSIVE SPACING */}
      {/* -------------------------------------------------- */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">2. Responsive Padding</h2>

        <div className="bg-blue-300 p-4 sm:p-8 md:p-12 lg:p-20 rounded shadow">
          Resize the screen and watch padding increase
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* SECTION 3: RESPONSIVE FLEX DIRECTION */}
      {/* -------------------------------------------------- */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">
          3. Responsive Flex Layout
        </h2>

        <div className="flex flex-col md:flex-row gap-6 bg-white p-6 rounded shadow">
          <Box color="bg-red-300" label="Box 1" />
          <Box color="bg-red-400" label="Box 2" />
          <Box color="bg-red-500" label="Box 3" />
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* SECTION 4: RESPONSIVE GRID */}
      {/* -------------------------------------------------- */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">4. Responsive Grid</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-white p-6 rounded shadow">
          {[...Array(8)].map((_, idx) => (
            <div
              key={idx}
              className="h-24 bg-purple-300 rounded flex items-center justify-center"
            >
              Item {idx + 1}
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* SECTION 5: RESPONSIVE VISIBILITY */}
      {/* -------------------------------------------------- */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">
          5. Responsive Visibility
        </h2>

        <div className="bg-white p-6 rounded shadow space-y-4 text-center">
          <p className="sm:hidden text-red-500">
            Visible ONLY on small screens (mobile).
          </p>

          <p className="hidden sm:block md:hidden text-blue-500">
            Visible ONLY on small → medium screens.
          </p>

          <p className="hidden md:block text-green-600">
            Visible ONLY on medium → large screens.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* SECTION 6: REAL-WORLD RESPONSIVE CARD LAYOUT */}
      {/* -------------------------------------------------- */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">
          6. Real-World Responsive Card Layout
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((card) => (
            <div key={card} className="bg-white p-6 rounded shadow">
              <h3 className="text-xl font-semibold mb-2">Card {card}</h3>
              <p className="text-gray-600">
                This card adjusts based on screen size using responsive grid
                classes.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Box({ color, label }) {
  return (
    <div
      className={`${color} h-24 rounded flex items-center justify-center text-white font-semibold`}
    >
      {label}
    </div>
  );
}