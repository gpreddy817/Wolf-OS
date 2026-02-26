import { useRef } from "react";
import Google from "./Google";
import Notes from "./Notes";
import Terminal from "./Terminal";
import Spotify from "./Spotify";
import Instagram from "./Instagram";
import Youtube from "./Youtube";
import Discord from "./Discord";
import Images from "./Images";
import Duckduckgo from "./Duckduckgo";

const appsMap = {
  google: Google,
  duckduckgo: Duckduckgo,
  notes: Notes,
  terminal: Terminal,
  spotify: Spotify,
  instagram: Instagram,
  youtube: Youtube,
  discord: Discord,
  images: Images,
};

const WindowManager = ({ openApps = {}, zOrder = [], closeApp, minimizeApp, bringToFront }) => {
  const containerRef = useRef(null);

  if (!zOrder) zOrder = [];
  if (!openApps) openApps = {};

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none">
      {zOrder.map((appId, index) => {
        const appState = openApps[appId];
        if (!appState || !appState.isOpen || appState.isMinimized) return null;

        const AppComponent = appsMap[appId];
        if (!AppComponent) return null;

        const isActive = zOrder[zOrder.length - 1] === appId;

        return (
          <div
            key={appId}
            className="fixed left-0 top-12 pointer-events-auto"
            style={{
              width: "100%",
              height: `calc(100% - 3rem)`,
              zIndex: index + 40,
            }}
            onMouseDown={() => bringToFront && bringToFront(appId)}
          >
            <AppComponent
              onClose={() => closeApp && closeApp(appId)}
              onMinimize={() => minimizeApp && minimizeApp(appId)}
              isActive={isActive}
              bringToFront={() => bringToFront && bringToFront(appId)}
            />
          </div>
        );
      })}
    </div>
  );
};

export default WindowManager;
