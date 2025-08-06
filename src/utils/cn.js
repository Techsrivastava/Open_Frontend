// Utility to merge class names (like clsx or classnames)
export function cn(...args) {
  return args.filter(Boolean).join(' ')
} 