import React from "react";

export default function Grid2() {
  return (
    <div className="min-h-screen bg-gray-100 p-10 space-y-10">

      {/* Basic Grid */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Basic Grid</h2>
        <div className="grid grid-cols-3 gap-4 bg-white p-4 rounded shadow">
          <div className="h-20 bg-blue-300 flex items-center justify-center">1</div>
          <div className="h-20 bg-blue-400 flex items-center justify-center">2</div>
          <div className="h-20 bg-blue-500 flex items-center justify-center">3</div>
        </div>
      </section>

      {/* Column Span */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Column Span</h2>
        <div className="grid grid-cols-3 gap-4 bg-white p-4 rounded shadow">
          <div className="col-span-2 h-24 bg-green-300 flex items-center justify-center">
            col-span-2
          </div>
          <div className="h-24 bg-green-500 flex items-center justify-center">
            col-span-1
          </div>
        </div>
      </section>

      {/* Responsive Grid */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Responsive Grid</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white p-4 rounded shadow">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="h-20 bg-purple-300 flex items-center justify-center"
            >
              {i + 1}
            </div>
          ))}
        </div>
      </section>

      {/* Custom Column Sizes */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Custom Grid Template</h2>
        <div className="grid grid-cols-[150px_1fr_2fr] gap-4 bg-white p-4 rounded shadow">
          <div className="h-20 bg-red-300 flex items-center justify-center">150px</div>
          <div className="h-20 bg-red-400 flex items-center justify-center">1fr</div>
          <div className="h-20 bg-red-500 flex items-center justify-center">2fr</div>
        </div>
      </section>

    </div>
  );
}