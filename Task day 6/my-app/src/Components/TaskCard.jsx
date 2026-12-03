import { Card, CardContent } from "../../srccomponents/ui/card.jsx"

function TaskCard({ name, message, age }) {
  return (
    <Card className="h-full border border-slate-200 shadow-sm">
      <CardContent className="p-5">
        <h3 className="text-base font-semibold text-slate-900">{name}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{message}</p>
        {age !== undefined && age !== null && (
          <p className="mt-4 text-xs font-medium text-slate-500">Age: {age}</p>
        )}
      </CardContent>
    </Card>
  )
}

export default TaskCard



