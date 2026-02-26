import { motion } from "framer-motion"
import { apps } from "../appIcons/apps"
import { useState } from "react"

const Search = ({ openApp }) => {
  const [q, setQ] = useState("")


  const filtered = apps.filter(a =>
    a.name.toLowerCase().includes(q.toLowerCase())
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      onClick={e => e.stopPropagation()}
      className="fixed top-20 left-1/2 -translate-x-1/2 z-[9999]
      w-[520px]
      bg-black/25 backdrop-blur-xl
      border border-white/10
      rounded-2xl p-4"
    >
      <input
        autoFocus
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder="Search apps"
        className="w-full bg-transparent outline-none text-white text-lg mb-3"
      />

      <div className="max-h-[280px] overflow-y-scroll scrollbar-hide">
        {filtered.length > 0 ? (
          filtered.map(app => (
            <div
              key={app.id}
              onClick={() => openApp(app.id)} // <-- THIS OPENS APP
              className="flex items-center gap-3 py-2 hover:bg-white/10 rounded-lg px-2 cursor-pointer"
            >
              <img src={app.icon} className="w-10 h-10" />
              <span className="text-white">{app.name}</span>
            </div>
          ))
        ) : (
          <div className="text-white/50 text-center py-4">
            No results found.
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default Search