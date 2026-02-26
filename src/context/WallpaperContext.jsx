import { createContext, useContext, useState } from "react"

const WallpaperContext = createContext()

export const WallpaperProvider = ({ children }) => {
  const [wallpaper, setWallpaper] = useState("bg1.png")

  return (
    <WallpaperContext.Provider value={{ wallpaper, setWallpaper }}>
      {children}
    </WallpaperContext.Provider>
  )
}

export const useWallpaper = () => useContext(WallpaperContext)
