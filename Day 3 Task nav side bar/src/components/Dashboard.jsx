import React from "react";
import TaskList from "./TaskList";

// Sample data – replace with your own later
const sampleTasks = [
  { title: "Card 1", description: "Some stats or info here." },
  { title: "Card 2", description: "More data displayed." },
  { title: "Card 3", description: "Additional metrics." },
];

function Dashboard() {
  return (
    <main className="flex-1 p-6 overflow-auto">
      <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>
      <TaskList tasks={sampleTasks} />
    </main>
  );
}

export default Dashboard;
