import React from "react";
import BaseApp from "./BaseApp";

const Google = ({ onClose, isActive, bringToFront }) => {
  return (
    <BaseApp
      title="Google"
      icon="https://www.google.com/favicon.ico"
      onClose={onClose}
      isActive={isActive}
      bringToFront={bringToFront}
    >
      <iframe
        src="https://www.google.com/webhp?igu=1"
        className="w-full h-full border-none"
        title="Google Search"
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-popups-to-escape-sandbox allow-top-navigation"
        allow="geolocation; microphone; camera"
      />
    </BaseApp>
  );
};

export default Google;