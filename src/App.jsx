import React, { useState, useEffect } from "react"
import Desktop from "./components/desktop/Desktop"
import StartMenu from "./components/navbar/StartMenu"
import WindowManager from "./components/windows/WindowManager"
import BootScreen from "./components/boot/BootScreen"

const App = () => {
  const [isMobile, setIsMobile] = useState(false)
  const [startOpen, setStartOpen] = useState(false)
  const [activeApp, setActiveApp] = useState(null)
  const [bootDone, setBootDone] = useState(false)

  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth
      const userAgent = navigator.userAgent.toLowerCase()
      const isMobileDevice =
        /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
          userAgent
        ) || width < 1024
      setIsMobile(isMobileDevice)
    }
    checkDevice()
    window.addEventListener("resize", checkDevice)
    return () => window.removeEventListener("resize", checkDevice)
  }, [])

 if (isMobile) {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center">
      <h1 className="text-white text-xl font-medium">Windows Experience Only</h1>
    </div>
  )
}


  if (!bootDone) {
    return <BootScreen onFinish={() => setBootDone(true)} />
  }

  return (
    <div className="w-screen h-screen overflow-hidden bg-black text-white">
      <Desktop onStart={() => setStartOpen(v => !v)} />
      {startOpen && <StartMenu openApp={setActiveApp} onClose={() => setStartOpen(false)} />}
      <WindowManager activeApp={activeApp} closeApp={() => setActiveApp(null)} />
    </div>
  )
}

export default App
