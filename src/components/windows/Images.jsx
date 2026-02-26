import React from "react"
import BaseApp from "./BaseApp"

const Images = (props) => {
  return (
    <BaseApp
      {...props} 
      title="Images"
      icon="/images/icons/images.png"
    >
      <div className="w-full h-full flex items-center justify-center bg-gray-800 text-gray-300 text-lg font-semibold select-none">
        This app will be available in the next update. Stay tuned!
      </div>
    </BaseApp>
  )
}

export default Images
