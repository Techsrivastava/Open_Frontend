"use client"

import { useState } from "react"

// If you don't have lucide-react, you can use this simple chevron component
const ChevronDownIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export default function MobileFilters() {
  const [sortBy, setSortBy] = useState("recommended")
  const [month, setMonth] = useState("all")

  return (
    <div className="md:hidden flex items-center justify-between bg-white  py-2 rounded-lg shadow-md w-full gap-3">
      {/* Sort By Dropdown */}
      <div className="relative flex items-center border border-gray-300 rounded-lg px-3 py-2 w-1/2">
        <span className="text-gray-600 text-sm whitespace-nowrap">Sort By:</span>
        <select
          className="ml-2 text-gray-800 text-sm focus:outline-none w-full bg-transparent appearance-none"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="recommended">Recommended</option>
          <option value="popular">Popular</option>
          <option value="newest">Newest</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
          <ChevronDownIcon />
        </div>
      </div>

      {/* Month Dropdown */}
      <div className="relative flex items-center border border-gray-300 rounded-lg px-3 py-2 w-1/2">
        <span className="text-gray-600 text-sm whitespace-nowrap">Month:</span>
        <select
          className="ml-2 text-gray-800 text-sm focus:outline-none w-full bg-transparent appearance-none"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        >
          <option value="all">All</option>
          <option value="jan">Jan</option>
          <option value="feb">Feb</option>
          <option value="mar">Mar</option>
          <option value="apr">Apr</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
          <ChevronDownIcon />
        </div>
      </div>
    </div>
  )
}

