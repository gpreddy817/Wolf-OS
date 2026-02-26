import React from "react"
import BaseApp from "./BaseApp"

const Discord = (props) => {
  return (
    <BaseApp
      {...props}
      title="Discord"
      icon="/images/icons/discord.png"
    >
      <div className="w-full h-full flex items-center justify-center text-white text-lg">
        This app will be available in the next update. Stay tuned!
      </div>
    </BaseApp>
  )
}

export default Discord
