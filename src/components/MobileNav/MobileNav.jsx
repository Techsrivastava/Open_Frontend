"use client"

import { useState, useEffect, useRef, useMemo, useCallback } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import { toast } from "react-toastify"
import { io } from "socket.io-client"
import logo from "../../assets/logo.png"
import axios from "axios"
import Badge from "../ui/Badge"
import Avatar from "../ui/Avatar"
import { FiPhoneCall, FiSearch, FiX, FiStar, FiMapPin, FiClock, FiUsers, FiTrendingUp } from "react-icons/fi"
import {
  Menu,
  ChevronDown,
  UserIcon,
  Settings,
  LogOut,
  Bell,
  Home,
  MapPin,
  Mountain,
  Compass,
  Camera,
  Phone,
  Heart,
  Shield,
  X,
  Calendar,
  Info,
  ChevronRight,
  Users,
  Search,
  BookOpen,
  Globe,
  Star,
} from "lucide-react"
import CurrencySwitcher from "../../CurrencySwitcher.jsx";
import Price from "../../Price";

const SOCKET_URL = "http://localhost:5000"

const MobileNav = () => {
  const { user, logout } = useAuth()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [searchSuggestions, setSearchSuggestions] = useState([])
  const [recentSearches, setRecentSearches] = useState([])
  const [isVoiceSearching, setIsVoiceSearching] = useState(false)
  const [speechRecognition, setSpeechRecognition] = useState(null)
  const [searchTimeout, setSearchTimeout] = useState(null)
  const searchCache = useRef(new Map())
  const [notifications, setNotifications] = useState([])
  const [showNotifications, setShowNotifications] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const socketRef = useRef(null)
  const [isTransparent, setIsTransparent] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [expandedMobileItems, setExpandedMobileItems] = useState([])

  const userMenuRef = useRef(null)
  const searchRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()

  // Popular destinations and trending searches
  const popularDestinations = [
    { name: "Kedarnath Dham", category: "Char Dham", trending: true },
    { name: "Badrinath Dham", category: "Char Dham", trending: true },
    { name: "Gangotri Dham", category: "Char Dham", trending: false },
    { name: "Yamunotri Dham", category: "Char Dham", trending: false },
    { name: "Valley of Flowers", category: "Trek", trending: true },
    { name: "Roopkund Trek", category: "Trek", trending: false },
  ]

  // Main navigation items
  const mainNavigationItems = useMemo(
    () => [
      {
        name: "Home",
        href: "/",
        icon: <Home className="w-4 h-4" />,
        description: "Return to homepage",
      },
      {
        name: "Treks",
        href: "/treks",
        icon: <Mountain className="w-4 h-4" />,
        description: "Adventure awaits",
      },
      {
        name: "Expeditions",
        href: "/expeditions",
        icon: <Compass className="w-4 h-4" />,
        description: "Epic adventures",
      },
      {
        name: "Char Dham",
        href: "/spiritual-trips",
        icon: <Shield className="w-4 h-4" />,
        description: "Sacred pilgrimage",
       
      },
      {
        name: "About Us",
        href: "/about",
        icon: <Info className="w-4 h-4" />,
        description: "Learn about our story",
      },
      {
        name: "Blog",
        href: "/blog",
        icon: <BookOpen className="w-4 h-4" />,
        description: "Travel stories & tips",
      },
      {
        name: "Work With Us",
        href: "/work-with-us",
        icon: <Users className="w-4 h-4" />,
        description: "Join our team",
      },
      {
        name: "Destinations",
        href: "/destination",
        icon: <Globe className="w-4 h-4" />,
        description: "Explore destinations",
        children: [
          { name: "Uttarakhand", href: "/destination/uttarakhand", description: "Land of Gods" },
          { name: "Himachal Pradesh", href: "/destination/himachal-pradesh", description: "Mountain paradise" },
          { name: "Kashmir", href: "/destination/kashmir", description: "Heaven on Earth" },
          { name: "Sikkim", href: "/destination/sikkim", description: "Hidden gem", isPopular: true },
          { name: "Northeast", href: "/destination/northeast", description: "Unexplored beauty", isNew: true },
        ],
      },
      { name: "Gallery", href: "/gallery", icon: <Camera className="w-4 h-4" />, description: "Visual journey" },
      { name: "Contact", href: "/contact", icon: <Phone className="w-4 h-4" />, description: "Get in touch" },
    ],
    [],
  )

  // Bottom navigation items
  const bottomNavItems = [
    {
      name: "Home",
      href: "/",
      icon: <Home className="w-5 h-5" />,
      activeIcon: <Home className="w-5 h-5" />,
    },
    {
      name: "Explore",
      href: "/expeditions",
      icon: <Compass className="w-5 h-5" />,
      activeIcon: <Compass className="w-5 h-5" />,
    },
    {
      name: "Treks",
      href: "/treks",
      icon: <Mountain className="w-5 h-5" />,
      activeIcon: <Mountain className="w-5 h-5" />,
    },
    {
      name: "Search",
      href: "#",
      icon: <Search className="w-5 h-5" />,
      activeIcon: <Search className="w-5 h-5" />,
      action: () => setIsMenuOpen(true),
    },
    {
      name: "Profile",
      href: "/profile",
      icon: <UserIcon className="w-5 h-5" />,
      activeIcon: <UserIcon className="w-5 h-5" />,
    },
  ]

  const isActive = useCallback(
    (href) => {
      if (href === "/") return location.pathname === "/"
      return location.pathname.startsWith(href)
    },
    [location.pathname],
  )

  const toggleMobileItem = useCallback((itemName) => {
    setExpandedMobileItems((prev) =>
      prev.includes(itemName) ? prev.filter((name) => name !== itemName) : [...prev, itemName],
    )
  }, [])

  const unreadNotifications = useMemo(() => notifications.filter((n) => !n.read).length, [notifications])

  // Search functionality
  const handleSearch = async (e) => {
    const query = e.target.value
    setSearchQuery(query)

    if (searchTimeout) {
      clearTimeout(searchTimeout)
    }

    if (query.length > 0) {
      if (query.length <= 2) {
        const suggestions = popularDestinations
          .filter((dest) => dest.name.toLowerCase().includes(query.toLowerCase()))
          .slice(0, 4)
        setSearchSuggestions(suggestions)
        setSearchResults([])
        return
      }

      const cachedResults = searchCache.current.get(query)
      if (cachedResults) {
        setSearchResults(cachedResults)
        setSearchSuggestions([])
        return
      }

      setIsLoading(true)
      setSearchSuggestions([])

      const timeout = setTimeout(async () => {
        try {
          const response = await fetch(`https://openbacken-production.up.railway.app/api/packages`)
          if (!response.ok) {
            throw new Error(`API error: ${response.statusText}`)
          }
          const result = await response.json()

          if (!result.success || !Array.isArray(result.data)) {
            console.error("Unexpected API response:", result)
            setSearchResults([])
            return
          }

          const filteredResults = result.data
            .filter((pkg) => {
              const categoryName = pkg.category && typeof pkg.category === "object" ? pkg.category.name : pkg.category
              return (
                (typeof pkg.name === "string" && pkg.name.toLowerCase().includes(query.toLowerCase())) ||
                (typeof pkg.location === "string" && pkg.location.toLowerCase().includes(query.toLowerCase())) ||
                (typeof categoryName === "string" && categoryName.toLowerCase().includes(query.toLowerCase())) ||
                (typeof pkg.description === "string" && pkg.description.toLowerCase().includes(query.toLowerCase()))
              )
            })
            .slice(0, 6)

          searchCache.current.set(query, filteredResults)

          if (searchCache.current.size > 50) {
            const firstKey = searchCache.current.keys().next().value
            searchCache.current.delete(firstKey)
          }

          setSearchResults(filteredResults)
        } catch (error) {
          console.error("Error fetching search results:", error)
          setSearchResults([])
        } finally {
          setIsLoading(false)
        }
      }, 300)

      setSearchTimeout(timeout)
    } else {
      setSearchResults([])
      setSearchSuggestions([])
    }
  }

  const handleSearchResultClick = (result) => {
    const newSearch = searchResults.find((r) => r._id === result._id)
    if (newSearch) {
      const updatedRecent = [newSearch, ...recentSearches.filter((r) => r._id !== result._id)].slice(0, 5)
      setRecentSearches(updatedRecent)
      localStorage.setItem("recentSearches", JSON.stringify(updatedRecent))
    }

    setSearchQuery("")
    setSearchResults([])
    setShowSearch(false)
    setIsSearchOpen(false)

    const slug = result.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")

    setTimeout(() => {
      navigate(`/packages/${slug}`, { state: { packageId: result._id } })
      window.scrollTo(0, 0)
    }, 10)
  }

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion.name)
    handleSearch({ target: { value: suggestion.name } })
  }

  const clearSearch = () => {
    setSearchQuery("")
    setSearchResults([])
    setSearchSuggestions([])
  }

  const handleClickOutside = (event) => {
    if (searchRef.current && !searchRef.current.contains(event.target)) {
      setShowSearch(false)
      setSearchResults([])
      setSearchSuggestions([])
    }
  }

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem("recentSearches")
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    setIsSearchOpen(false)
    setSearchResults([])
    setSearchSuggestions([])
  }, [location.pathname])

  const handleLogout = () => {
    logout()
    setIsMenuOpen(false)
    toast.success("Logged out successfully")
    navigate("/")
  }

  const getRandomRating = () => (Math.random() * 2 + 3).toFixed(1)
  const getRandomReviews = () => Math.floor(Math.random() * 500 + 50)

  useEffect(() => {
    return () => {
      searchCache.current.clear()
    }
  }, [])

  // Mobile Navigation Item Component
  const MobileNavItem = ({ item }) => {
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedMobileItems.includes(item.name)

    return (
      <div className="w-full">
        <div
          className={`flex items-center justify-between w-full p-4 rounded-xl transition-all duration-300 group hover:bg-[#0E2D33]/10 ${
            isActive(item.href) ? "bg-[#0E2D33]/10 text-[#0E2D33]" : ""
          }`}
        >
          {hasChildren ? (
            <button onClick={() => toggleMobileItem(item.name)} className="flex items-center gap-3 flex-1 text-left">
              {item.icon && (
                <div
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    isActive(item.href) ? "bg-[#0E2D33]/10 text-[#0E2D33]" : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {item.icon}
                </div>
              )}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{item.name}</span>
                </div>
                {item.description && <p className="text-xs text-gray-500 mt-1">{item.description}</p>}
              </div>
              <ChevronRight
                className={`w-4 h-4 text-gray-400 transition-all duration-300 ${
                  isExpanded ? "rotate-90 text-[#0E2D33]" : ""
                }`}
              />
            </button>
          ) : (
            <Link to={item.href} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 flex-1">
              {item.icon && (
                <div
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    isActive(item.href) ? "bg-[#0E2D33]/10 text-[#0E2D33]" : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {item.icon}
                </div>
              )}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{item.name}</span>
                </div>
                {item.description && <p className="text-xs text-gray-500 mt-1">{item.description}</p>}
              </div>
            </Link>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div className="mt-2 ml-6 space-y-1 animate-in slide-in-from-top-2 duration-300">
            {item.children?.map((child) => (
              <Link
                key={child.href}
                to={child.href}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-gray-50 ${
                  isActive(child.href) ? "bg-[#0E2D33]/10 text-[#0E2D33]" : ""
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${isActive(child.href) ? "bg-[#0E2D33]" : "bg-gray-300"}`} />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{child.name}</span>
                  </div>
                  {child.description && <p className="text-xs text-gray-500 mt-0.5">{child.description}</p>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Modern Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex items-center justify-around h-16 px-2">
          {bottomNavItems.map((item, index) => {
            const isActiveItem = item.href === "#" ? false : isActive(item.href)
            
            return (
              <button
                key={index}
                onClick={() => {
                  if (item.action) {
                    item.action()
                  } else {
                    navigate(item.href)
                    window.scrollTo(0, 0)
                  }
                }}
                className={`flex flex-col items-center justify-center flex-1 h-full transition-all duration-300 ${
                  isActiveItem
                    ? "text-[#0E2D33]"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <div className={`relative ${isActiveItem ? "scale-110" : "scale-100"} transition-transform duration-300`}>
                  {isActiveItem ? item.activeIcon : item.icon}
                  {item.name === "Profile" && user && (
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"></div>
                  )}
                </div>
                <span className="text-xs mt-1 font-medium">{item.name}</span>
                {isActiveItem && (
                  <div className="absolute bottom-0 w-8 h-1 bg-[#0E2D33] rounded-t-full"></div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Mobile Menu */}
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <img
                    src={logo}
                    alt="Open Door Expeditions Logo"
                    width={100}
                    height={32}
                    className="object-contain"
                  />
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Search Section */}
              <div className="p-4 border-b border-gray-100">
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search destinations..."
                    value={searchQuery}
                    onChange={handleSearch}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent text-sm"
                  />
                </div>
              </div>

              {/* Navigation Items */}
              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {mainNavigationItems.map((item) => (
                  <MobileNavItem key={item.name} item={item} />
                ))}
              </div>

              {/* User Section */}
              <div className="p-4 border-t border-gray-100">
                {user ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Avatar
                        src={user?.avatar}
                        alt={user?.name || "User"}
                        fallback={user?.name?.charAt(0) || "U"}
                        className="w-10 h-10"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        to="/profile"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-2 p-2 text-sm hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        <UserIcon className="w-4 h-4" />
                        Profile
                      </Link>
                      <Link
                        to="/bookings"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-2 p-2 text-sm hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        <Calendar className="w-4 h-4" />
                        Bookings
                      </Link>
                    </div>
                    <button
                      onClick={() => {
                        handleLogout()
                        setIsMenuOpen(false)
                      }}
                      className="w-full flex items-center gap-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        navigate("/login")
                        setIsMenuOpen(false)
                      }}
                      className="w-full px-4 py-2 border border-[#0E2D33] text-[#0E2D33] rounded-lg hover:bg-[#0E2D33]/10 transition-colors"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => {
                        navigate("/signup")
                        setIsMenuOpen(false)
                      }}
                      className="w-full px-4 py-2 bg-[#0E2D33] text-white rounded-lg hover:bg-[#0E2D33]/90 transition-colors"
                    >
                      Sign Up
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default MobileNav 