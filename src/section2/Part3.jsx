import React from "react";

export default function Part3() {
  return (
    <div className="w-full min-h-screen bg-gray-100 p-10 flex flex-col items-center space-y-20">

      {/* ======================================================
          SECTION: TYPOGRAPHY
      ======================================================= */}
      <section className="w-full max-w-3xl bg-gray-300 p-8 rounded-2xl shadow">
        <h2 className="text-3xl font-bold mb-6">Typography</h2>

        {/* Font Family */}
        <h3 className="text-xl font-semibold mb-2">Font Family</h3>
        <p className="font-sans">font-sans → Sans-serif text</p>
        <p className="font-serif">font-serif → Serif text</p>
        <p className="font-mono">font-mono → Monospace text</p>

        {/* Font Size */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Font Size</h3>
        <p className="text-xs">text-xs</p>
        <p className="text-sm">text-sm</p>
        <p className="text-base">text-base</p>
        <p className="text-xl">text-xl</p>
        <p className="text-4xl font-bold">text-4xl</p>

        {/* Font Smoothing */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Font Smoothing</h3>
        <p className="antialiased">antialiased</p>
        <p className="subpixel-antialiased">subpixel-antialiased</p>

        {/* Font Style */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Font Style</h3>
        <p className="italic">italic</p>
        <p className="not-italic">not-italic</p>

        {/* Font Weight */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Font Weight</h3>
        <p className="font-light">font-light</p>
        <p className="font-normal">font-normal</p>
        <p className="font-medium">font-medium</p>
        <p className="font-bold">font-bold</p>

        {/* Letter Spacing */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Letter Spacing</h3>
        <p className="tracking-tight">tracking-tight</p>
        <p className="tracking-normal">tracking-normal</p>
        <p className="tracking-wide">tracking-wide</p>

        {/* Line Height */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Line Height</h3>
        <p className="leading-none">leading-none</p>
        <p className="leading-tight">leading-tight</p>
        <p className="leading-relaxed">leading-relaxed</p>

        {/* Line Clamp */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Line Clamp</h3>
        <p className="line-clamp-2 w-80">
          A long paragraph of text that will be clamped to exactly two lines using Tailwind line-clamp utility.
        </p>

        {/* Text Align */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Text Alignment</h3>
        <p className="text-left">text-left</p>
        <p className="text-center">text-center</p>
        <p className="text-right">text-right</p>

        {/* Text Decoration */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Text Decoration</h3>
        <p className="underline decoration-red-500 decoration-2">
          underline decoration-red-500 decoration-2
        </p>
        <p className="line-through decoration-blue-500">line-through</p>
        <p className="underline underline-offset-4">underline-offset-4</p>

        {/* Text Transform */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Text Transform</h3>
        <p className="uppercase">uppercase</p>
        <p className="capitalize">capitalize this sentence</p>

        {/* Text Overflow */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Text Overflow</h3>
        <p className="truncate w-40">truncate → This is long text that gets truncated.</p>
        <p className="overflow-ellipsis whitespace-nowrap w-40">
          overflow-ellipsis example text.
        </p>

        {/* White Space */}
        <h3 className="text-xl font-semibold mt-8 mb-2">White Space</h3>
        <p className="whitespace-normal">whitespace-normal allows wrapping.</p>
        <p className="whitespace-nowrap">whitespace-nowrap prevents wrapping.</p>
      </section>




      {/* ======================================================
          SECTION: BACKGROUNDS
      ======================================================= */}
      <section className="w-full max-w-5xl bg-white p-8 rounded-2xl shadow">
        <h2 className="text-3xl font-bold mb-6">Backgrounds</h2>

        {/* Background Color */}
        <h3 className="text-xl font-semibold mb-2">Background Colors</h3>
        <div className="flex space-x-4">
          <div className="bg-red-300 p-4 rounded">bg-red-300</div>
          <div className="bg-green-300 p-4 rounded">bg-green-300</div>
          <div className="bg-blue-300 p-4 rounded">bg-blue-300</div>
        </div>

        {/* Background Image */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Background Image</h3>
        <div className="h-24 w-full bg-cover bg-center rounded"
          style={{ backgroundImage: "url('https://picsum.photos/300')" }}>
        </div>

        {/* Background Size */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Background Size</h3>
        <div className="bg-blue-200 bg-cover h-20 p-3 rounded">bg-cover</div>
        <div className="bg-blue-200 bg-contain h-20 p-3 rounded mt-2">bg-contain</div>

        {/* Background Repeat */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Background Repeat</h3>
        <div className="bg-repeat bg-[url('https://picsum.photos/60')] h-32 rounded" />
        <div className="bg-no-repeat bg-[url('https://picsum.photos/60')] h-32 rounded mt-4" />

        {/* Background Clip */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Background Clip</h3>
        <div className="p-6 bg-blue-500 text-white rounded bg-clip-padding border-4 border-black">
          bg-clip-padding
        </div>
      </section>




      {/* ======================================================
          SECTION: BORDERS
      ======================================================= */}
      <section className="w-full max-w-5xl bg-white p-8 rounded-2xl shadow">
        <h2 className="text-3xl font-bold mb-6">Borders</h2>

        {/* Border Width */}
        <h3 className="text-xl font-semibold mb-2">Border Width</h3>
        <div className="flex space-x-4">
          <div className="border p-3 rounded">border</div>
          <div className="border-2 p-3 rounded">border-2</div>
          <div className="border-4 p-3 rounded">border-4</div>
        </div>

        {/* Border Color */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Border Colors</h3>
        <div className="flex space-x-4">
          <div className="border-2 border-red-500 p-3 rounded">border-red-500</div>
          <div className="border-2 border-blue-500 p-3 rounded">border-blue-500</div>
          <div className="border-2 border-green-600 p-3 rounded">border-green-600</div>
        </div>

        {/* Border Style */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Border Style</h3>
        <div className="flex space-x-4">
          <div className="border border-dashed p-3 rounded">dashed</div>
          <div className="border border-dotted p-3 rounded">dotted</div>
          <div className="border border-double p-3 rounded">double</div>
        </div>

        {/* Border Radius */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Border Radius</h3>
        <div className="flex space-x-4">
          <div className="bg-gray-200 p-4 rounded">rounded</div>
          <div className="bg-gray-200 p-4 rounded-xl">rounded-xl</div>
          <div className="bg-gray-200 p-4 rounded-full">rounded-full</div>
        </div>

        {/* Outline */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Outline</h3>
        <button className="outline-2 outline-blue-500 outline-offset-2 p-3 rounded">
          outline
        </button>
      </section>




      {/* ======================================================
          SECTION: EFFECTS
      ======================================================= */}
      <section className="w-full max-w-5xl bg-white p-8 rounded-2xl shadow">
        <h2 className="text-3xl font-bold mb-6">Effects</h2>

        {/* Box Shadow */}
        <h3 className="text-xl font-semibold mb-2">Box Shadows</h3>
        <div className="flex space-x-4">
          <div className="p-4 bg-white shadow-sm rounded">shadow-sm</div>
          <div className="p-4 bg-white shadow-md rounded">shadow-md</div>
          <div className="p-4 bg-white shadow-lg rounded">shadow-lg</div>
          <div className="p-4 bg-white shadow-xl rounded">shadow-xl</div>
        </div>

        {/* Text Shadow */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Text Shadow</h3>
        <p className="text-3xl font-bold shadow-md shadow-black/40">Sample Text Shadow</p>

        {/* Opacity */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Opacity</h3>
        <div className="flex space-x-4">
          <div className="bg-red-500 text-white p-3 rounded opacity-100">opacity-100</div>
          <div className="bg-red-500 text-white p-3 rounded opacity-60">opacity-60</div>
          <div className="bg-red-500 text-white p-3 rounded opacity-30">opacity-30</div>
        </div>

        {/* Mix Blend Mode */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Mix Blend Mode</h3>
        <div className="flex space-x-4 relative">
          <div className="w-20 h-20 bg-blue-500 mix-blend-multiply"></div>
          <div className="w-20 h-20 bg-red-500 mix-blend-multiply"></div>
        </div>

        {/* Mask Image */}
        <h3 className="text-xl font-semibold mt-8 mb-2">Mask Image</h3>
        <div
          className="h-32 w-32 bg-blue-400 mask-[url('https://upload.wikimedia.org/wikipedia/commons/3/3f/Logo_Black.png')] mask-size-contain mask-repeat-no-repeat"
        ></div>
      </section>
    </div>
  );
}