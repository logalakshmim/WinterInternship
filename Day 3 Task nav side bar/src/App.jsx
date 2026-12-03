import React from "react";
import "./index.css"; // Tailwind styles

function App() {
  // Sample data for cards
  const cards = [
    { title: "Card 1", description: "Some stats or info here." },
    { title: "Card 2", description: "More data displayed." },
    { title: "Card 3", description: "Additional metrics." },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Top navigation bar */}
      <header className="h-12 bg-blue-600 text-white flex items-center px-4 shadow">
        <h1 className="text-lg font-semibold">My Dashboard</h1>
      </header>

      {/* Main area: sidebar + dashboard */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r p-4 overflow-y-auto">
          <h2 className="text-xl font-bold mb-4">Menu</h2>
          <nav className="space-y-2">
            <a href="#" className="block text-gray-700 hover:bg-gray-200 rounded px-2 py-1">Dashboard</a>
            <a href="#" className="block text-gray-700 hover:bg-gray-200 rounded px-2 py-1">Projects</a>
            <a href="#" className="block text-gray-700 hover:bg-gray-200 rounded px-2 py-1">Settings</a>
          </nav>
        </aside>

        {/* Dashboard */}
        <main className="flex-1 p-6 overflow-auto">
          <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cards.map((c, i) => (
              <div key={i} className="bg-white rounded shadow p-4">
                <h3 className="font-medium mb-2">{c.title}</h3>
                <p className="text-sm text-gray-600">{c.description}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
