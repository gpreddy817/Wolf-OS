import React, { useState } from "react";
import AppIcon from "../appIcons/AppIcon";
import { apps } from "../appIcons/apps";

const Taskbar = ({ openApps, zOrder, openApp, bringToFront }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="h-12 w-[40%] bg-black/10 backdrop-blur-sm fixed bottom-4 left-1/2 -translate-x-1/2 flex items-end justify-center gap-4 rounded-xl shadow-lg border border-white/10 px-4">
      {apps.map((app, index) => {
        const appState = openApps[app.id];
        const isOpen = appState?.isOpen;
        const isMinimized = appState?.isMinimized;
        const isActive = zOrder[zOrder.length - 1] === app.id && !isMinimized;

        return (
          <div key={app.id} className="relative flex flex-col items-center">
            <AppIcon
              icon={app.icon}
              name={app.name}
              onClick={() => {
                if (!isOpen) {
                  openApp(app.id);
                } else {
                  bringToFront(app.id);
                }
              }}
              index={index}
              hoveredIndex={hoveredIndex}
              setHoveredIndex={setHoveredIndex}
            />
            {isOpen && (
              <div
                className={`mt-1 w-2 h-2 rounded-full ${
                  isActive ? "bg-green-500" : "bg-white"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Taskbar;
