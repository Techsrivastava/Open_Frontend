import { useState } from "react"

const Avatar = ({
  src,
  alt,
  fallback,
  className = "",
}) => {
  const [imageError, setImageError] = useState(false)

  return (
    <div className={`relative rounded-full overflow-hidden bg-gradient-to-br from-[#0E2D33] to-red-600 ${className}`}>
      {src && !imageError ? (
        <img
          src={src || "/placeholder.svg"}
          alt={alt}
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-white font-semibold">{fallback}</div>
      )}
    </div>
  )
}

export default Avatar
