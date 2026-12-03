import TaskCard from "./TaskCard"

const tasks = [
  {
    id: 1,
    name: "Title 1",
    message: "Title 1 is shown",
    age: 20,
  },
  {
    id: 2,
    name: "Title 2",
    message: "Title 2 is shown",
    age: 25,
  },
  {
    id: 3,
    name: "Title 3",
    message: "Title 3 is shown",
    age: 20,
  },
]

function TaskList() {
  return (
    <section aria-labelledby="task-list-heading" id="tasks">
      <div className="mb-4">
        <p className="text-sm font-medium text-slate-500">Your work</p>
        <h2 className="mt-1 text-xl font-semibold text-slate-900" id="task-list-heading">
          Task list
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tasks.map((task) => (
          <TaskCard
            age={task.age}
            key={task.id}
            message={task.message}
            name={task.name}
          />
        ))}
      </div>
    </section>
  )
}

export default TaskList
