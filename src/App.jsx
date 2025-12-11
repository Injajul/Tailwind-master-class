import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import ThemeToggleBTN from "./section5/ch14/ThemeToggleBTN";
import ThemeDemoCard from "./section5/ch13/Theme";
import UIStructure from "./section6/UIStructure";
import Psuedo from "./section4/ch11/PsuedoClass";
import Animations from "./section4/ch12/Animation";
import Grid from "./section3/Grid";




export default function App() {
  return (
    <BrowserRouter>
      {/* Navbar to switch pages */}
      <div className="bg-card text-text border-b border-border p-4 flex justify-between items-center">
        <nav className="flex gap-4">
          <Link to="/theme" className="hover:opacity-70">Theme</Link>
          <Link to="/ui-sctructure" className="hover:opacity-70">UI</Link>
          <Link to="psuedo" className="hover:opacity-70">Psuedo</Link>
          <Link to="animation" className="hover:opacity-70">Animation</Link>
          <Link to="grid" className="hover:opacity-70">Grid</Link>
          
        </nav>

        {/* Dark/Light Toggle */}
        <ThemeToggleBTN/>
      </div>

      {/* Page Content */}
      <div className="bg-bg text-text min-h-screen p-4">
        <Routes>
          <Route path="/theme" element={<ThemeDemoCard />} />
          <Route path="/ui-sctructure" element={<UIStructure />} />
          <Route path="/psuedo" element={<Psuedo />} />
          <Route path="/animation" element={<Animations />} />
          <Route path="/grid" element={<Grid />} />
       
      
        </Routes>
      </div>
    </BrowserRouter>
  );
}