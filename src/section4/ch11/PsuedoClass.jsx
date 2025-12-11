import React from "react";

export default function Psuedo() {
  return (
    <div className="min-h-screen bg-bg text-text p-10 space-y-16 transition">

      {/* ------------------------ PAGE HEADER ------------------------ */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">Tailwind Pseudo-Class Playground</h1>
        <p className="text-text opacity-70 mt-2">
          Hover, focus, active, disabled — everything in one clean UI.
        </p>
      </div>


      {/* ----------------------------------------------------------------- */}
      {/* 1. HOVER STATES */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-card p-6 rounded-xl shadow border border-border">
        <h2 className="text-2xl font-semibold mb-4">1. Hover</h2>

        <div className="flex gap-6 items-center">
          <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 hover:scale-105 transition">
            Hover Me
          </button>

          <div className="w-20 h-20 bg-red-400 rounded-lg hover:bg-red-600 hover:rotate-6 transition"></div>
        </div>
      </section>


      {/* ----------------------------------------------------------------- */}
      {/* 2. FOCUS STATES */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-card p-6 rounded-xl shadow border border-border">
        <h2 className="text-2xl font-semibold mb-4">2. Focus</h2>

        <input
          type="text"
          placeholder="Click to focus"
          className="border border-border p-3 rounded w-full bg-bg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
        />
      </section>


      {/* ----------------------------------------------------------------- */}
      {/* 3. ACTIVE STATES */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-card p-6 rounded-xl shadow border border-border">
        <h2 className="text-2xl font-semibold mb-4">3. Active</h2>

        <button className="px-6 py-3 bg-green-500 text-white rounded-lg active:scale-95 transition">
          Press Me
        </button>
      </section>


      {/* ----------------------------------------------------------------- */}
      {/* 4. DISABLED STATES */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-card p-6 rounded-xl shadow border border-border">
        <h2 className="text-2xl font-semibold mb-4">4. Disabled</h2>

        <button
          disabled
          className="px-6 py-3 bg-gray-300 text-gray-700 rounded cursor-not-allowed disabled:opacity-50"
        >
          Disabled Button
        </button>
      </section>


      {/* ----------------------------------------------------------------- */}
      {/* 5. FIRST / LAST / ODD / EVEN */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-card p-6 rounded-xl shadow border border-border">
        <h2 className="text-2xl font-semibold mb-4">5. First / Last / Odd / Even</h2>

        <div className="space-y-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className="p-3 rounded bg-bg border border-border odd:bg-card even:bg-bg first:border-t-4 last:border-b-4 transition"
            >
              Item {n}
            </div>
          ))}
        </div>
      </section>


      {/* ----------------------------------------------------------------- */}
      {/* 6. GROUP HOVER */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-card p-6 rounded-xl shadow border border-border">
        <h2 className="text-2xl font-semibold mb-4">6. Group Hover</h2>

        <div className="group bg-bg p-6 rounded-lg shadow border border-border w-64 mx-auto text-center cursor-pointer">
          <img
            src="https://via.placeholder.com/150"
            className="rounded mb-4 group-hover:scale-105 transition duration-300"
          />
          <p className="opacity-40 group-hover:opacity-100 transition">
            Hover parent to reveal me
          </p>
        </div>
      </section>


      {/* ----------------------------------------------------------------- */}
      {/* 7. PEER FOCUS */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-card p-6 rounded-xl shadow border border-border">
        <h2 className="text-2xl font-semibold mb-4">7. Peer Focus</h2>

        <div>
          <label className="text-text opacity-60 peer-focus:text-blue-600 transition">
            Username
          </label>

          <input
            type="text"
            className="peer w-full p-3 bg-bg border border-border rounded mt-2 focus:border-blue-500 outline-none"
          />
        </div>
      </section>


      {/* ----------------------------------------------------------------- */}
      {/* 8. BEFORE & AFTER */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-card p-6 rounded-xl shadow border border-border">
        <h2 className="text-2xl font-semibold mb-4">8. Before / After</h2>

        <div className="relative pl-6 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-3 before:h-3 before:bg-blue-500 before:rounded-full">
          This bullet is created with a before: class.
        </div>
      </section>


      {/* ----------------------------------------------------------------- */}
      {/* 9. DARK MODE */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-card p-6 rounded-xl shadow border border-border">
        <h2 className="text-2xl font-semibold mb-4">9. Dark Mode</h2>

        <div className="bg-bg p-6 rounded-lg border border-border shadow transition">
          Toggle dark mode on your HTML and everything adjusts.
        </div>
      </section>

    </div>
  );
}
