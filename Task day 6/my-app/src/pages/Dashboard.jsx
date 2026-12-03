import Counter from "../Components/Counter"
import Navbar from "../Components/Navbar"
import Sidebar from "../Components/Sidebar"
import TaskList from "../Components/TaskList"

function Dashboard(){
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" id="overview">
      <Navbar />
      <div className="mx-auto flex max-w-7xl flex-col md:min-h-[calc(100vh-4rem)] md:flex-row">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-8 px-5 py-8 sm:px-8">
          <section aria-labelledby="dashboard-heading">
            <p className="text-sm font-medium text-slate-500">Welcome back</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight" id="dashboard-heading">
              Dashboard
            </h1>
          </section>
          <section aria-labelledby="attendance-heading" id="counter">
            <h2 className="mb-3 text-lg font-semibold" id="attendance-heading">
              Attendance counter
            </h2>
            <Counter />
          </section>
          <TaskList />
        </main>
      </div>
    </div>
  )
}

export default Dashboard