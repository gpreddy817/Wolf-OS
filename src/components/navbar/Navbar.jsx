import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import StartMenu from "./StartMenu"
import Search from "./Search"
import TimeCalendar from "./TimeCalendar"
import ControlCenter from "./ControlCenter"
import Wallpaper from "./Wallpaper"
import "remixicon/fonts/remixicon.css"

const Navbar = ({ openApp }) => {
  const navRef = useRef(null)

  const [startMenuOpen, setStartMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [timeOpen, setTimeOpen] = useState(false)
  const [controlOpen, setControlOpen] = useState(false)
  const [wallpaperOpen, setWallpaperOpen] = useState(false)

  const [time, setTime] = useState("")
  const [date, setDate] = useState("")
  const [battery, setBattery] = useState(null)
  const [networkSpeed, setNetworkSpeed] = useState("--")
  const [fullscreen, setFullscreen] = useState(false)

  const closeAllMenus = () => {
    setStartMenuOpen(false)
    setSearchOpen(false)
    setTimeOpen(false)
    setControlOpen(false)
    setWallpaperOpen(false)
  }

  const openMenu = (menuSetter) => {
    closeAllMenus()
    menuSetter(true)
  }

  // Update time/date every minute
  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }))
      setDate(now.toLocaleDateString([], { day: "2-digit", month: "short" }))
    }
    update()
    const i = setInterval(update, 60000)
    return () => clearInterval(i)
  }, [])

  // Battery
  useEffect(() => {
    if (navigator.getBattery) {
      navigator.getBattery().then((b) => {
        const updateBattery = () => setBattery(Math.round(b.level * 100))
        updateBattery()
        b.addEventListener("levelchange", updateBattery)
      })
    }
  }, [])

  // Network
  useEffect(() => {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection
    const updateSpeed = () => {
      if (connection && connection.downlink) setNetworkSpeed(Math.round(connection.downlink))
    }
    updateSpeed()
    if (connection) {
      connection.addEventListener("change", updateSpeed)
      return () => connection.removeEventListener("change", updateSpeed)
    }
  }, [])

  // Close menus on outside click or ESC
  useEffect(() => {
    const outside = (e) => {
      if (!navRef.current?.contains(e.target)) closeAllMenus()
    }
    const esc = (e) => {
      if (e.key === "Escape") closeAllMenus()
    }

    window.addEventListener("mousedown", outside)
    window.addEventListener("keydown", esc)
    return () => {
      window.removeEventListener("mousedown", outside)
      window.removeEventListener("keydown", esc)
    }
  }, [])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setFullscreen(true)
    } else {
      document.exitFullscreen()
      setFullscreen(false)
    }
  }

  return (
    <>
      <motion.div
        ref={navRef}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="h-12 w-full flex items-center justify-between fixed top-0 left-0 px-4 py-2 z-50 select-none"
      >
        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              startMenuOpen ? closeAllMenus() : openMenu(setStartMenuOpen)
            }
            className={`w-8 h-8 bg-black/40 backdrop-blur-sm shadow-lg border ${
              startMenuOpen ? "border-blue-400/50" : "border-white/10"
            } rounded-xl overflow-hidden flex-shrink-0 cursor-pointer transition-all`}
          >
            <img
              src="./Wolfos.png"
              className="h-full w-full object-contain"
              alt="Wolf OS"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-[250px] h-8 px-2 bg-black/50 backdrop-blur-sm shadow-lg border border-white/10 rounded-xl flex items-center overflow-hidden"
          >
            <div className="text-[11px] text-[#e4e4e4] font-apple leading-tight whitespace-nowrap">
              <span className="text-[13px] text-white font-apple block">
                Wolf OS v1.0
              </span>
              <a
                href="https://github.com/gpreddy817"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline"
              >
                Girish
              </a>
              <span> · Creative-Web Developer</span>
            </div>
          </motion.div>
        </div>

        <div className="flex items-center gap-2">
          {/* search */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() =>
              searchOpen ? closeAllMenus() : openMenu(setSearchOpen)
            }
            className={`h-8 px-3 bg-black/40 backdrop-blur-sm shadow-lg border ${
              searchOpen ? "border-blue-400/50" : "border-white/10"
            } rounded-xl flex items-center justify-center gap-2 text-white cursor-pointer transition-all`}
          >
            <i className="ri-search-line text-sm" />
            <span className="text-xs hidden sm:inline">Search</span>
          </motion.div>

          {/* Time */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => (timeOpen ? closeAllMenus() : openMenu(setTimeOpen))}
            className={`h-8 px-3 bg-black/40 backdrop-blur-sm shadow-lg border ${
              timeOpen ? "border-blue-400/50" : "border-white/10"
            } rounded-xl flex items-center gap-2 text-white cursor-pointer transition-all`}
          >
            <i className="ri-calendar-line text-sm" />
            <span className="text-xs">{date}</span>
            <i className="ri-time-line text-sm" />
            <span className="text-xs">{time}</span>
            <i className="ri-arrow-up-line text-green-500 text-xs" />
            <span className="text-xs">{networkSpeed} Mbps</span>
          </motion.div>

          {/* Language + Battery */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="h-8 px-3 bg-black/40 backdrop-blur-sm shadow-lg border border-white/10 rounded-xl flex items-center gap-2 text-white"
          >
            <i className="ri-global-line text-sm" />
            <span className="text-xs">EN</span>
            <i className="ri-arrow-down-s-line text-xs" />
            <i className="ri-battery-2-charge-line text-sm" />
            <span className="text-xs">{battery ?? "--"}%</span>
          </motion.div>

          {/* Icons: Fullscreen, Wallpaper, Settings */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="h-8 px-3 bg-black/40 backdrop-blur-sm shadow-lg border border-white/10 rounded-xl flex items-center gap-3 text-white"
          >
            <motion.i
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleFullscreen}
              className={`${
                fullscreen ? "ri-fullscreen-exit-line" : "ri-fullscreen-line"
              } cursor-pointer text-sm`}
            />
            <motion.i
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="ri-wifi-line cursor-pointer text-sm"
            />
            <motion.i
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() =>
                wallpaperOpen ? closeAllMenus() : openMenu(setWallpaperOpen)
              }
              className={`ri-image-line cursor-pointer text-sm ${
                wallpaperOpen ? "text-blue-400" : ""
              }`}
            />
            <motion.i
              whileHover={{ scale: 1.2, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={() =>
                controlOpen ? closeAllMenus() : openMenu(setControlOpen)
              }
              className={`ri-settings-3-line cursor-pointer text-sm ${
                controlOpen ? "text-blue-400" : ""
              }`}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* AnimatePresence for menus */}
      <AnimatePresence>
        {startMenuOpen && <StartMenu onClose={closeAllMenus} openApp={openApp} />}
        {searchOpen && <Search onClose={closeAllMenus} openApp={openApp} />}
        {timeOpen && (
          <motion.div
            key="time"
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <TimeCalendar />
          </motion.div>
        )}
        {controlOpen && (
          <motion.div
            key="control"
            initial={{ opacity: 0, scale: 0.95, x: 10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: 10 }}
            transition={{ duration: 0.25 }}
          >
            <ControlCenter />
          </motion.div>
        )}
        {wallpaperOpen && (
          <motion.div
            key="wallpaper"
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <Wallpaper onClose={closeAllMenus} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
