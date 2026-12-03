import { useState } from "react"

function Counter() {
  const [attendance, setAttendance] = useState(0)

  function increment() {
    setAttendance((currentAttendance) => currentAttendance + 1)
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-900 sm:p-10">
      <section className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Attendance</h1>
        <p aria-live="polite" className="mt-4 text-4xl font-bold">
          {attendance}
        </p>
        <button
          className="mt-5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          onClick={increment}
          type="button"
        >
          Increment
        </button>
      </section>
    </main>
  )
}

export default Counter
