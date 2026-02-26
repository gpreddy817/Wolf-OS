const getDockStyle = (index, hoveredIndex) => {
  if (hoveredIndex === null) {
    return { scale: 1, lift: 0 }
  }

  const distance = Math.abs(index - hoveredIndex)

  if (distance === 0) return { scale: 1.5, lift: 10 }
  if (distance === 1) return { scale: 1.3, lift: 6 }
  if (distance === 2) return { scale: 1.15, lift: 3 }

  return { scale: 1, lift: 0 }
}

const AppIcon = ({
  icon,
  name,
  onClick,
  index,
  hoveredIndex,
  setHoveredIndex,
}) => {
  const { scale, lift } = getDockStyle(index, hoveredIndex)

  return (
    <button
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
      onClick={onClick}
      style={{
        transform: `translateY(-${lift}px) scale(${scale})`,
      }}
      className="
        relative
        w-12 h-12
        flex items-center justify-center
        transition-transform duration-200 ease-out
      "
    >
      <img
        src={icon}
        alt={name}
        className="w-12 h-12 select-none pointer-events-none"
      />

      <span
        className="
          absolute -top-8
          px-2 py-1
          rounded-md
          bg-black/70 backdrop-blur-sm
          text-white text-xs
          opacity-0
          group-hover:opacity-100
          transition
          whitespace-nowrap
          pointer-events-none
        "
      >
        {name}
      </span>
    </button>
  )
}

export default AppIcon
