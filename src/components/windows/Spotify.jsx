import React from "react";
import BaseApp from "./BaseApp";

const Spotify = (props) => {
  return (
    <BaseApp
      {...props}
      title="Spotify"
      icon="/images/icons/spotify.png"
    >
      <div className="w-full h-full bg-black">
        <iframe
          src="https://open.spotify.com/embed/playlist/13EY2pDlJrDUe7sm41fOQU"
          width="100%"
          height="100%"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          title="Shreya Ghoshal Playlist"
        />
      </div>
    </BaseApp>
  );
};

export default Spotify;
