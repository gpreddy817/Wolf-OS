import React, { useState } from "react";
import Taskbar from "../taskbar/Taskbar";
import Navbar from "../navbar/Navbar";
import WindowManager from "../windows/WindowManager";
import { useWallpaper } from "../../context/WallpaperContext";

const Desktop = () => {
  const { wallpaper } = useWallpaper();

  const [openApps, setOpenApps] = useState({});
  const [zOrder, setZOrder] = useState([]);

  const openApp = (appId) => {
    setOpenApps((prev) => ({
      ...prev,
      [appId]: { isOpen: true, isMinimized: false },
    }));
    bringToFront(appId);
  };

  const closeApp = (appId) => {
    setOpenApps((prev) => ({
      ...prev,
      [appId]: { ...prev[appId], isOpen: false, isMinimized: false },
    }));
    setZOrder((prev) => prev.filter((id) => id !== appId));
  };

  const minimizeApp = (appId) => {
    setOpenApps((prev) => ({
      ...prev,
      [appId]: { ...prev[appId], isMinimized: true },
    }));
    // Keep in zOrder for taskbar dot
  };

  const bringToFront = (appId) => {
    setZOrder((prev) => [...prev.filter((id) => id !== appId), appId]);
    setOpenApps((prev) => ({
      ...prev,
      [appId]: { ...prev[appId], isMinimized: false },
    }));
  };

  return (
    <div
      className="h-screen w-screen bg-cover bg-center transition-all duration-700"
      style={{ backgroundImage: `url(/images/BackgroundImages/${wallpaper})` }}
    >
      <Navbar openApp={openApp} />

      <WindowManager
        openApps={openApps}
        zOrder={zOrder}
        closeApp={closeApp}
        minimizeApp={minimizeApp}
        bringToFront={bringToFront}
      />

      <Taskbar openApps={openApps} zOrder={zOrder} openApp={openApp} bringToFront={bringToFront} />
    </div>
  );
};

export default Desktop;
