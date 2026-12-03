import React from "react";

function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r p-4 overflow-y-auto">
      <h2 className="text-xl font-bold mb-4">Menu</h2>
      <nav className="space-y-2">
        <a href="#" className="block text-gray-700 hover:bg-gray-200 rounded px-2 py-1">Dashboard</a>
        <a href="#" className="block text-gray-700 hover:bg-gray-200 rounded px-2 py-1">Projects</a>
        <a href="#" className="block text-gray-700 hover:bg-gray-200 rounded px-2 py-1">Settings</a>
      </nav>
    </aside>
  );
}

export default Sidebar;

