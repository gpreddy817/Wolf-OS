import { motion } from "framer-motion"
import "remixicon/fonts/remixicon.css"

const ControlCenter = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      onClick={e => e.stopPropagation()}
      className="fixed top-20 right-6 z-[9999]
      w-[320px]
      bg-black/20 backdrop-blur-xl
      border border-white/10
      rounded-2xl p-4 space-y-4"
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="glass-btn"><i className="ri-wifi-line" /> Wi-Fi</div>
        <div className="glass-btn"><i className="ri-bluetooth-line" /> BT</div>
        <div className="glass-btn"><i className="ri-moon-line" /> Focus</div>
        <div className="glass-btn"><i className="ri-sun-line" /> Display</div>
      </div>

      <div className="h-2 bg-black/20 rounded-full overflow-hidden">
        <div className="h-full w-[65%] bg-white/60" />
      </div>
    </motion.div>
  )
}

export default ControlCenter