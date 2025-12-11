import React from "react";

export default function Flex2() {
  return (
    <div className="min-h-screen bg-gray-100 p-10 space-y-10">
      {/* Direction */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Flex Direction</h2>
        <div className="flex gap-4 bg-white p-4 rounded shadow">
          <div className="w-20 h-20 bg-blue-300 flex items-center justify-center">1</div>
          <div className="w-20 h-20 bg-blue-400 flex items-center justify-center">2</div>
          <div className="w-20 h-20 bg-blue-500 flex items-center justify-center">3</div>
        </div>

        <div className="flex flex-col gap-4 bg-white p-4 mt-4 rounded shadow">
          <div className="w-full h-16 bg-green-300 flex items-center justify-center">A</div>
          <div className="w-full h-16 bg-green-400 flex items-center justify-center">B</div>
          <div className="w-full h-16 bg-green-500 flex items-center justify-center">C</div>
        </div>
      </section>

      {/* Alignment */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Alignment</h2>

        <div className="flex justify-between items-center bg-white p-4 rounded shadow h-24">
          <div className="w-16 h-16 bg-red-300"></div>
          <div className="w-16 h-16 bg-red-400"></div>
          <div className="w-16 h-16 bg-red-500"></div>
        </div>
      </section>

      {/* Flex Grow */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Flex Grow (flex-1)</h2>

        <div className="flex gap-4 bg-white p-4 rounded shadow">
          <div className="bg-purple-300 flex-1 h-20 flex items-center justify-center">flex-1</div>
          <div className="bg-purple-400 flex-1 h-20 flex items-center justify-center">flex-1</div>
        </div>
      </section>

      {/* Wrap */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Flex Wrap</h2>

        <div className="flex flex-wrap gap-4 bg-white p-4 rounded shadow">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="w-24 h-16 bg-yellow-300 flex items-center justify-center"
            >
              {i + 1}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}