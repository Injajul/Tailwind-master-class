import React from "react";

export default function Part2() {
  return (
    <div className="w-full min-h-screen bg-gray-100 flex flex-col items-center p-10">
 
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-10">Tailwind Box Model & Sizing Demo</h1>

<div className="w-64 max-w-xs bg-amber-600 p-2">
    <div className="w-72 bg-amber-200"> Bx </div>
</div>
      {/* BOX MODEL CARD */}
      <div className="max-w-xl w-full bg-white p-6 rounded-xl shadow-md border mb-14">
        <h2 className="text-xl font-semibold mb-4">1. Box Model Demo</h2>

        <div className="m-6 p-6 border-4 border-blue-600 bg-blue-50">
          <div className="p-4 border-2 border-green-500 bg-green-50">
            <p className="text-gray-800 font-medium">
              Content → (This text)  
              Padding → p-4  
              Border → border-2  
              Margin → m-6  
            </p>
          </div>
        </div>
      </div>

      {/* WIDTH EXAMPLES */}
      <div className="max-w-3xl w-full bg-white p-6 rounded-xl shadow-md border mb-14">
        <h2 className="text-xl font-semibold mb-4">2. Width Utilities</h2>

        <div className="space-y-4">
          <div className="w-1/2 bg-purple-300 p-2">w-1/2 (50%)</div>
          <div className="w-1/3 bg-purple-400 p-2">w-1/3 (33%)</div>
          <div className="w-full bg-purple-500 p-2 text-white">w-full (100%)</div>
          <div className="w-40 bg-purple-600 p-2 text-white">w-40 (fixed width)</div>
          <div className="w-screen bg-purple-700 p-2 text-white">w-screen (full viewport width)</div>
        </div>
      </div>

      {/* HEIGHT EXAMPLES */}
      <div className="max-w-3xl w-full bg-white p-6 rounded-xl shadow-md border mb-14">
        <h2 className="text-xl font-semibold mb-4">3. Height Utilities</h2>

        <div className="flex space-x-6">
          <div className="w-32 h-20 bg-orange-300 p-2">h-20</div>
          <div className="w-32 h-40 bg-orange-400 p-2">h-40</div>
          <div className="w-32 h-auto bg-orange-500 p-2 text-white">
            h-auto (grows with content)
          </div>
        </div>
      </div>

      {/* MAX-WIDTH + MIN-WIDTH */}
      <div className="max-w-3xl w-full bg-white p-6 rounded-xl shadow-md border">
        <h2 className="text-xl font-semibold mb-4">4. Max/Min Width Utilities</h2>

        <div className="bg-teal-100 p-4 mb-4 max-w-xs">
          max-w-xs → text container with max width
        </div>

        <div className="bg-teal-200 p-4 min-w-full">
          min-w-full → cannot shrink smaller than full width
        </div>

        <div className="flex space-x-4 mt-6">
          <div className="bg-teal-300 p-4 min-w-0 flex-1 overflow-hidden">
            min-w-0 → this box can shrink inside a flex layout
          </div>

          <div className="bg-teal-500 text-white p-4 min-w-fit">
            min-w-fit → stays as wide as content
          </div>
        </div>
      </div>

    </div>
  );
}