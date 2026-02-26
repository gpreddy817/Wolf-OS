import { motion } from "framer-motion"
import { apps } from "../appIcons/apps"

const StartMenu = ({ openApp, onClose }) => {
  return (
    <motion.div
      initial={{ y: 10, opacity: 0, scale: 0.96 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      onMouseLeave={onClose}
      className="fixed top-20 left-6 bg-black/25 backdrop-blur-3xl border border-white/10 rounded-3xl p-4 z-[9999]"
    >
      <div className="grid grid-cols-4 gap-4">
        {apps.map((app) => (
          <button
            key={app.id}
            onClick={() => {
              openApp(app.id) 
              onClose()     
            }}
            className="w-[100px] h-[100px] hover:scale-105 active:scale-95 transition"
          >
            <img src={app.icon} className="w-full h-full" />
          </button>
        ))}
      </div>
    </motion.div>
  )
}

export default StartMenu