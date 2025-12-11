import React from "react";

export default function () {
  return (
    <div className="space-y-4">
      <div>
        <div className="bg-red-400 h-40 w-64">Box1</div>
        <span className="inline-block bg-amber-400 h-40 w-64">Box2</span>
        <span className=" block bg-amber-500 h-20">Box3</span>
        <span className="hidden sm:block bg-amber-600">Box4</span>
      </div>
    </div>
  );
}
