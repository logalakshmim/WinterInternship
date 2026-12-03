import React from "react";
import TaskCard from "./TaskCard";

function TaskList({ tasks }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {tasks.map((task, idx) => (
        <TaskCard key={idx} title={task.title} description={task.description} />
      ))}
    </div>
  );
}

export default TaskList;

