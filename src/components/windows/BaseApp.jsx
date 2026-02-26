import { Rnd } from "react-rnd";
import { motion } from "framer-motion";
import React, { useState } from "react";

const BaseApp = ({ onClose, onMinimize, title, icon, isActive, bringToFront, children }) => {
  const defaultWidth = 900;
  const defaultHeight = 600;
  const defaultX = window.innerWidth / 2 - defaultWidth / 2;
  const defaultY = window.innerHeight / 2 - defaultHeight / 2;

  const [size, setSize] = useState({ width: defaultWidth, height: defaultHeight });
  const [position, setPosition] = useState({ x: defaultX, y: defaultY });
  const [isMaximized, setIsMaximized] = useState(false);

  const handleMaximize = () => setIsMaximized((prev) => !prev);

  return (
    <Rnd
      size={isMaximized ? { width: window.innerWidth, height: window.innerHeight - 48 } : size}
      position={position}
      minWidth={400}
      minHeight={300}
      bounds="window"
      enableResizing={!isMaximized}
      dragHandleClassName="title-bar"
      onDragStop={(e, d) => setPosition({ x: d.x, y: d.y })}
      onResizeStop={(e, dir, ref, pos) => {
        setSize({ width: ref.offsetWidth, height: ref.offsetHeight });
        setPosition(pos);
      }}
      style={{
        zIndex: isActive ? 50 : 40,
        borderRadius: isMaximized ? 0 : "1rem",
        background: "#1c1c1c",
        border: "1px solid #333",
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
        overflow: "hidden",
      }}
      onMouseDown={() => bringToFront && bringToFront()}
    >
      <div className="title-bar h-12 flex items-center justify-between px-4 bg-gray-900 border-b border-gray-700 cursor-move">
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            <motion.button onClick={onClose} className="w-3 h-3 bg-red-500 rounded-full" />
            <motion.button onClick={onMinimize} className="w-3 h-3 bg-yellow-500 rounded-full" />
            <motion.button onClick={handleMaximize} className="w-3 h-3 bg-green-500 rounded-full" />
          </div>
          <span className="ml-2 text-gray-200 text-sm flex items-center gap-2">
            {icon && <img src={icon} alt={title} className="w-4 h-4" />}
            {title}
          </span>
        </div>
      </div>

      <div className="w-full h-[calc(100%-3rem)] overflow-hidden">
        {children}
      </div>
    </Rnd>
  );
};

export default BaseApp;