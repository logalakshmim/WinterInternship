import React from "react";

function TaskCard({ title, description }) {
  return (
    <div className="bg-white rounded shadow p-4">
      <h3 className="font-medium mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

export default TaskCard;

