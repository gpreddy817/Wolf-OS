import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const BootScreen = ({ onFinish }) => {
  const [phase, setPhase] = useState("bios")
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("apple"), )
    const t2 = setTimeout(() => setPhase("desktop"), )
    const t3 = setTimeout(() => onFinish?.(), 3500)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [onFinish])

  
  return (
    <div className="fixed inset-0 z-[9999] bg-black overflow-hidden font-[SF Pro Display]">


      <AnimatePresence>
        {phase === "desktop" && (
          <motion.div
            className="absolute inset-0 bg-[url('/images/BackgroundImages/bg1.png')] bg-cover bg-center"
            initial={{ scale: 1.8, filter: "blur(50px)" }}
            animate={{ scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>

      {phase === "desktop" && (
        <motion.div
          className="absolute inset-0 bg-black/30 backdrop-blur-xl"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 2 }}
        />
      )}

      <motion.div
        className="absolute bottom-10 left-0 right-0 flex flex-col items-center space-y-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase !== "bios" ? 1 : 0 }}
        transition={{ delay: 1.2, duration: 1.2 }}
      >
        <p className="text-white/40 text-[11px]">
          
        </p>
        <div className="w-[220px] h-[2px] bg-white/15 rounded-full overflow-hidden mt-2">
          <motion.div
            className="h-full bg-white"
            style={{ width: `${progress}%`, boxShadow: "0 0 10px rgba(255,255,255,0.4)" }}
            transition={{ ease: "linear", duration: 0.05 }}
          />
        </div>
      </motion.div>
    </div>
  )
}

export default BootScreen