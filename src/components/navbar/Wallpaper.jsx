import { motion } from "framer-motion"
import { useWallpaper } from "../../context/WallpaperContext"

const wallpapers = ["bg1.png", "bg2.png", "bg3.png"]

const Wallpaper = ({ onClose }) => {
  const { setWallpaper } = useWallpaper()

  const handleWallpaperChange = (bg) => {
    setWallpaper(bg)
    if (onClose) {
      setTimeout(onClose, 200) 
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className="
        fixed top-16 right-6 z-50
        w-80 p-4
        bg-black/40 backdrop-blur-xl
        border border-white/20
        rounded-2xl shadow-2xl
      "
    >
      <h3 className="text-white text-sm font-medium mb-3 px-1">
        Choose Wallpaper
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {wallpapers.map((bg) => (
          <motion.img
            key={bg}
            src={`/images/BackgroundImages/${bg}`}
            onClick={() => handleWallpaperChange(bg)}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="
              w-full aspect-square
              object-cover rounded-lg
              cursor-pointer
              border-2 border-white/10
              hover:border-blue-400/50
              transition-all duration-100
              shadow-md
            "
          />
        ))}
      </div>
    </motion.div>
  )
}

export default Wallpaper