import React from "react";

export default function UIStructure() {
  return (
    <div className="min-h-screen bg-bg text-text">
      
      {/* ----------- TOP HEADER ----------- */}
      <header className="flex justify-between items-center px-6 py-4 border-b border-border bg-card">
        <div className="flex gap-4">
          <div className="w-20 h-10 bg-card rounded-lg flex items-center justify-center shadow">
            Box1
          </div>
          <div className="w-20 h-10 bg-card rounded-lg flex items-center justify-center shadow">
            Box2
          </div>
          <div className="w-20 h-10 bg-card rounded-lg flex items-center justify-center shadow">
            Box3
          </div>
        </div>

        <div className="w-12 h-12 rounded-full bg-card shadow flex items-center justify-center">
          4
        </div>
      </header>

      {/* ----------- LAYOUT: SIDEBAR + MAIN ----------- */}
      <div className="flex flex-1">
        
        {/* ----------- SIDEBAR ----------- */}
        <aside className="w-64 bg-card border-r border-border p-4 min-h-screen">
          <h2 className="text-lg font-semibold mb-4">Sidebar</h2>

          <nav className="space-y-3">
            <div className="h-10 bg-bg border border-border rounded flex items-center px-3">
              Dashboard
            </div>
            <div className="h-10 bg-bg border border-border rounded flex items-center px-3">
              Projects
            </div>
            <div className="h-10 bg-bg border border-border rounded flex items-center px-3">
              Settings
            </div>
          </nav>
        </aside>

        {/* ----------- MAIN CONTENT ----------- */}
        <main className="flex-1 p-6">
          
          {/* TOP SECTION */}
          <section className="mb-6">
            <h1 className="text-2xl font-semibold mb-4">Top Section</h1>
            <div className="h-24 bg-card border border-border shadow rounded-lg"></div>
          </section>

          {/* CARDS SECTION */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Cards</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="h-40 bg-card border border-border shadow rounded-lg flex items-center justify-center">
                Card 1
              </div>
              <div className="h-40 bg-card border border-border shadow rounded-lg flex items-center justify-center">
                Card 2
              </div>
              <div className="h-40 bg-card border border-border shadow rounded-lg flex items-center justify-center">
                Card 3
              </div>
              <div className="h-40 bg-card border border-border shadow rounded-lg flex items-center justify-center">
                Card 4
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
