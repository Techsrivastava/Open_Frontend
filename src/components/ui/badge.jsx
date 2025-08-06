const Badge = ({
  children,
  className = "",
  variant = "default",
}) => {
  const variants = {
    default: "bg-[#0E2D33] text-white",
    outline: "border border-[#0E2D33] text-[#0E2D33] bg-transparent",
    secondary: "bg-gray-100 text-gray-800",
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
