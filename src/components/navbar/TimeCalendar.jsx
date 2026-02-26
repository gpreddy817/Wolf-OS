import { useEffect, useState } from "react"

const TimeCalendar = () => {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(i)
  }, [])

  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  })

  const date = now.toLocaleDateString([], {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  })

  const month = now.toLocaleDateString([], { month: "long" })
  const year = now.getFullYear()
  const daysInMonth = new Date(year, now.getMonth() + 1, 0).getDate()
  const firstDay = new Date(year, now.getMonth(), 1).getDay()

  return (
    <div className="fixed top-16 right-6 w-72 bg-black/40 backdrop-blur-sm text-white rounded-2xl p-4 z-50">
      <div className="text-center mb-4">
        <p className="text-2xl font-apple">{time}</p>
        <p className="text-sm text-white/70">{date}</p>
      </div>

      <div className="text-center mb-2 text-sm font-apple">
        {month} {year}
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs text-white/60 mb-2">
        <span>Su</span>
        <span>Mo</span>
        <span>Tu</span>
        <span>We</span>
        <span>Th</span>
        <span>Fr</span>
        <span>Sa</span>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`e-${i}`} />
        ))}

        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1
          const isToday = day === now.getDate()
          return (
            <div
              key={day}
              className={`h-8 flex items-center justify-center rounded-md ${
                isToday ? "bg-white text-black" : "hover:bg-white/10"
              }`}
            >
              {day}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default TimeCalendar
