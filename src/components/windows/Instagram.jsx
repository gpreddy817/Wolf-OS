import React from "react";
import BaseApp from "./BaseApp";

const Instagram = (props) => {
  const openInstagram = () => {
    window.open("https://instagram.com", "_blank", "noopener,noreferrer");
  };

  return (
    <BaseApp
      {...props}
      title="Instagram"
      icon="/images/icons/instagram.png"
    >
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 text-white select-none">
        
        <h2 className="text-2xl font-semibold mb-6">
          Open Instagram in Browser
        </h2>

        <button
          onClick={openInstagram}
          className="px-6 py-3 bg-white text-black rounded-lg hover:bg-gray-200 transition duration-200"
        >
          Launch Instagram
        </button>

      </div>
    </BaseApp>
  );
};

export default Instagram;
