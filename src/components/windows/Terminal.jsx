import React, { useState, useRef, useEffect } from "react";
import BaseApp from "./BaseApp";

const Terminal = (props) => {
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");
  const [historyIndex, setHistoryIndex] = useState(null);
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, [history]);

  const commands = {
    help: () =>
      `Available commands:\nhelp, echo [text], date, clear, youtube, spotify`,
    date: () => new Date().toString(),
    echo: (args) => args.join(" "),
    youtube: () => "Type: open youtube app from your Web OS icons",
    spotify: () => "Type: open spotify app from your Web OS icons",
  };

  const handleCommand = (cmd) => {
    const parts = cmd.trim().split(" ");
    const base = parts[0];
    const args = parts.slice(1);

    if (base === "clear") {
      setHistory([]);
      return;
    }

    const output = commands[base] ? commands[base](args) : `'${base}' is not recognized`;
    setHistory([...history, { cmd, output }]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleCommand(input);
      setHistoryIndex(null);
      setInput("");
    } else if (e.key === "ArrowUp") {
      if (history.length === 0) return;
      const newIndex = historyIndex === null ? history.length - 1 : Math.max(historyIndex - 1, 0);
      setHistoryIndex(newIndex);
      setInput(history[newIndex]?.cmd || "");
    } else if (e.key === "ArrowDown") {
      if (history.length === 0 || historyIndex === null) return;
      const newIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(newIndex);
      setInput(history[newIndex]?.cmd || "");
    }
  };

  return (
    <BaseApp {...props} title="Terminal" icon="/images/icons/terminal.png">
      <div className="w-full h-full bg-gray-900 text-gray-200 font-mono p-4 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto mb-2">
          {history.map((item, idx) => (
            <div key={idx} className="mb-1">
              <div>
                <span className="text-green-500">➜</span> {item.cmd}
              </div>
              <div className="ml-4">{item.output}</div>
            </div>
          ))}
        </div>
        <div className="flex">
          <span className="text-green-500 mr-2">➜</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-gray-900 outline-none text-gray-200 font-mono"
            placeholder="Type 'help' for commands"
          />
        </div>
      </div>
    </BaseApp>
  );
};

export default Terminal;
