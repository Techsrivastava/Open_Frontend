"use client"

import { useState, useEffect, useRef, useMemo, useCallback } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import { toast } from "react-toastify"
import { io } from "socket.io-client"
import logo from "../../assets/logo.png"
import axios from "axios"
// import Button from "../../components/ui/button"
import Badge from "../../components/ui/Badge"
import Avatar from "../../components/ui/Avatar"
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
} from "lucide-react"
import CurrencySwitcher from "../../CurrencySwitcher.jsx";
import Price from "../../Price";

const SOCKET_URL = "http://localhost:5000"

// Dropdown Component
const Dropdown = ({ trigger, children, isOpen, onOpenChange }) => {
  return (
    <div className="relative">
      <div onClick={() => onOpenChange(!isOpen)}>{trigger}</div>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => onOpenChange(false)} />
          <div className="absolute right-0 top-full mt-2 z-20 bg-white rounded-lg shadow-lg border border-gray-200 min-w-[200px] animate-in slide-in-from-top-2 duration-300">
            {children}
          </div>
        </>
      )}
    </div>
  )
}

const Navbar = ({ heroRef }) => {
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
        icon: <Camera className="w-4 h-4" />,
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
        icon: <MapPin className="w-4 h-4" />,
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

  // All your existing search functionality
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

  // Voice search functionality
  const startVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      toast.error("Voice search not supported in this browser")
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()

    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = "en-IN"

    recognition.onstart = () => {
      setIsVoiceSearching(true)
    }

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setSearchQuery(transcript)
      handleSearch({ target: { value: transcript } })
      setIsVoiceSearching(false)
    }

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error)
      setIsVoiceSearching(false)
      toast.error("Voice search failed. Please try again.")
    }

    recognition.onend = () => {
      setIsVoiceSearching(false)
    }

    recognition.start()
    setSpeechRecognition(recognition)
  }

  const stopVoiceSearch = () => {
    if (speechRecognition) {
      speechRecognition.stop()
    }
    setIsVoiceSearching(false)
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

  // All your existing useEffect hooks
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

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef && heroRef.current) {
        const heroBottom = heroRef.current.getBoundingClientRect().bottom
        setIsTransparent(heroBottom > 0)
      } else {
        setIsTransparent(window.scrollY < 80)
      }
    }
    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [heroRef])

  const handleMenuClick = (category, path) => {
    navigate(path)
  }

  const isActiveRoute = (path) => {
    return location.pathname === path
  }

  const handleLogoClick = () => {
    navigate("/")
    window.scrollTo(0, 0)
    setIsSearchOpen(false)
    setSearchResults([])
    setShowSearch(false)
    setIsUserMenuOpen(false)
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen)
  }

  const handleLogout = () => {
    logout()
    setIsUserMenuOpen(false)
    toast.success("Logged out successfully")
    navigate("/")
  }

  const handleProfileClick = () => {
    if (!user) {
      toast.error("Please login to view your profile")
      navigate("/login")
      return
    }
    navigate("/profile")
  }

  const getRandomRating = () => (Math.random() * 2 + 3).toFixed(1)
  const getRandomReviews = () => Math.floor(Math.random() * 500 + 50)

  useEffect(() => {
    return () => {
      searchCache.current.clear()
    }
  }, [])

  // Notification functionality
  useEffect(() => {
    if (user && user._id) {
      axios
        .get(`${SOCKET_URL}/api/notifications?userId=${user._id}`)
        .then((res) => {
          setNotifications(res.data.data || [])
          setUnreadCount((res.data.data || []).filter((n) => !n.read).length)
        })
        .catch((err) => console.error("Error fetching notifications:", err))
    }
  }, [user])

  useEffect(() => {
    if (!user || !user._id) return
    if (socketRef.current) return
    const socket = io(SOCKET_URL, { transports: ["websocket"] })
    socketRef.current = socket
    socket.emit("join", user._id)
    socket.on("notification", (notification) => {
      setNotifications((prev) => [notification, ...prev])
      setUnreadCount((prev) => prev + 1)
      toast.info(notification.message || "You have a new notification!")
    })
    return () => {
      socket.disconnect()
      socketRef.current = null
    }
  }, [user])

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
    setUnreadCount(0)
  }

  const handleBellClick = () => {
    setShowNotifications(true)
    if (user && user._id) {
      axios
        .get(`${SOCKET_URL}/api/notifications?userId=${user._id}`)
        .then((res) => {
          setNotifications(res.data.data || [])
          setUnreadCount((res.data.data || []).filter((n) => !n.read).length)
        })
        .catch((err) => console.error("Error fetching notifications:", err))
    }
    setUnreadCount(0)
  }

  const handleCloseModal = () => setShowNotifications(false)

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
      {/* Desktop Header */}
      <header
        className={`sticky top-0 z-[60] transition-all duration-300 ${isTransparent ? "bg-transparent shadow-none" : "bg-white shadow-md"}`}
      >
        <div className="container flex h-16 items-center justify-between px-4 md:px-6 max-w-7xl mx-auto">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center hover:opacity-80 transition-all duration-300 hover:scale-105 flex-shrink-0"
            onClick={handleLogoClick}
          >
            <img
              src={logo}
              alt="Open Door Expeditions Logo"
              width={120}
              height={40}
              className="object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation - centered */}
          <div className="flex-1 flex justify-center">
            <nav className="hidden lg:flex ml-8 gap-1">
              {/* Valley of Flowers Button with Animation */}
              {/* <Link
                  to="/packages/valley-of-flowers-trek"
                className={`px-4 md:px-5 lg:px-6 py-2 md:py-2.5 rounded-full border-2 border-[#0E2D33] relative overflow-hidden group ${
                  isActiveRoute("/packages/valley-of-flowers-trek")
                      ? "bg-[#0E2D33] text-white"
                      : "text-[#0E2D33] hover:bg-[#0E2D33] hover:text-white"
                } transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center animate-bounce hover:animate-none`}
                  onClick={() => {
                    handleMenuClick("Valley of Flowers", "/packages/valley-of-flowers-trek")
                    window.scrollTo(0, 0)
                  }}
                >
                  <span className="relative z-10 font-medium whitespace-nowrap flex items-center">
                    Valley of Flowers
                  <span
                    className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full font-semibold animate-pulse"
                    style={{ fontSize: "11px", lineHeight: "16px" }}
                  >
                    Hot Deal
                  </span>
                    <span className="absolute inset-0 bg-gradient-to-r from-[#0E2D33] to-[#FF8C00] opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                  </span>
              </Link> */}

              {mainNavigationItems.slice(0, 4).map((item) => {
                if (item.children) {
                  return (
                    <Dropdown
                      key={item.name}
                      isOpen={activeDropdown === item.name}
                      onOpenChange={(open) => setActiveDropdown(open ? item.name : null)}
                      trigger={
                        <Button
                          variant="ghost"
                          className={`flex items-center gap-1.5 text-sm font-medium transition-all duration-300 hover:bg-[#0E2D33]/10 hover:scale-105 px-3 py-2 h-9 ${
                            isActive(item.href) ? "text-[#0E2D33] bg-[#0E2D33]/10" : ""
                          }`}
                        >
                          <span>{item.name}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-300 ml-0.5 ${
                              activeDropdown === item.name ? "rotate-180" : ""
                            }`}
                          />
                        </Button>
                      }
                    >
                      <div className="p-2">
                        <div className="text-xs text-gray-500 uppercase tracking-wider px-3 py-2 font-semibold">
                    {item.name}
                        </div>
                        <div className="border-t border-gray-100 my-2" />
                        {item.children?.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className={`flex items-center gap-3 w-full p-3 transition-colors rounded-lg mx-1 hover:bg-gray-50 ${
                              isActive(child.href) ? "text-[#0E2D33] bg-[#0E2D33]/10" : ""
                            }`}
                            onClick={() => setActiveDropdown(null)}
                          >
                            <div
                              className={`w-2 h-2 rounded-full ${
                                isActive(child.href) ? "bg-[#0E2D33]" : "bg-gray-300"
                              }`}
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">{child.name}</span>
                              </div>
                              {child.description && <p className="text-xs text-gray-500 mt-0.5">{child.description}</p>}
                            </div>
                  </Link>
                        ))}
                      </div>
                    </Dropdown>
                  )
                }
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:bg-[#0E2D33]/10 hover:scale-105 flex items-center gap-1.5 h-9 ${
                      isActive(item.href) ? "text-[#0E2D33] bg-[#0E2D33]/10" : ""
                    }`}
                  >
                    <span>{item.name}</span>
                          </Link>
                )
              })}
             

              {/* More Dropdown for Desktop */}
              <Dropdown
                isOpen={activeDropdown === "more"}
                onOpenChange={(open) => setActiveDropdown(open ? "more" : null)}
                trigger={
                  <Button
                    variant="ghost"
                    className="flex items-center gap-1.5 text-sm font-medium transition-all duration-300 hover:bg-[#0E2D33]/10 hover:scale-105 px-3 py-2 h-9"
                  >
                    <span>More</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ml-0.5 ${
                        activeDropdown === "more" ? "rotate-180" : ""
                      }`}
                    />
                  </Button>
                }
              >
                <div className="p-2">
                  {mainNavigationItems.slice(4).map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={`flex items-center gap-3 w-full p-3 transition-colors rounded-lg mx-1 hover:bg-gray-50 ${
                        isActive(item.href) ? "text-[#0E2D33] bg-[#0E2D33]/10" : ""
                      }`}
                      onClick={() => setActiveDropdown(null)}
                    >
                      {item.icon}
                      <div className="flex-1">
                        <span className="font-medium text-sm">{item.name}</span>
                        {item.description && <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>}
                      </div>
                      </Link>
                  ))}
                </div>
              </Dropdown>
            </nav>
          </div>
          <CurrencySwitcher />
          
          {/* User Section */}
          <div className="hidden lg:flex items-center gap-2 ml-2">
            {/* Search */}
              <div className="relative" ref={searchRef}>
                <button
                  onClick={() => setShowSearch(!showSearch)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200 group"
                >
                  <FiSearch className="w-5 h-5 group-hover:text-[#0E2D33] transition-colors duration-200" />
                </button>
                {showSearch && (
                  <div className="absolute right-0 mt-2 w-80 md:w-96 lg:w-[420px] bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                    {/* Search Header */}
                    <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-[#FFF5F0] to-white">
                      <div className="flex items-center space-x-3">
                        <div className="relative flex-1">
                          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                          <input
                            type="text"
                            placeholder="Search destinations, packages, treks..."
                            value={searchQuery}
                            onChange={handleSearch}
                            className="w-full pl-10 pr-16 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent text-sm transition-all duration-200 bg-white"
                            autoFocus
                          />
                          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                            {searchQuery && (
                              <button
                                onClick={clearSearch}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                              >
                                <FiX className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={isVoiceSearching ? stopVoiceSearch : startVoiceSearch}
                            className={`p-1 rounded-full transition-all duration-200 ${
                              isVoiceSearching
                                  ? "bg-red-100 text-red-600 animate-pulse"
                                  : "text-gray-400 hover:text-[#0E2D33] hover:bg-[#FFF5F0]"
                              }`}
                              title={isVoiceSearching ? "Stop voice search" : "Start voice search"}
                            >
                              {isVoiceSearching ? (
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                  <path
                                    fillRule="evenodd"
                                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              ) : (
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                  <path
                                    fillRule="evenodd"
                                    d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              )}
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => setShowSearch(false)}
                          className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                        >
                          <FiX className="w-5 h-5 text-gray-500" />
                        </button>
                      </div>
                    </div>

                    {isVoiceSearching && (
                      <div className="px-4 py-2 bg-red-50 border-b border-red-100">
                        <div className="flex items-center space-x-2 text-red-600">
                          <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                          <span className="text-sm font-medium">Listening... Speak now</span>
                          <button
                            onClick={stopVoiceSearch}
                            className="ml-auto text-xs bg-red-100 hover:bg-red-200 px-2 py-1 rounded transition-colors"
                          >
                            Stop
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Search Content */}
                    <div className="max-h-96 overflow-y-auto">
                      {isLoading && (
                        <div className="p-6 text-center">
                          <div className="animate-spin rounded-full h-8 w-8 border-2 border-[#0E2D33] border-t-transparent mx-auto"></div>
                          <p className="text-sm text-gray-500 mt-2">Searching amazing destinations...</p>
                        </div>
                      )}

                      {/* Search Suggestions */}
                      {searchSuggestions.length > 0 && (
                        <div className="p-4">
                          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                            <FiTrendingUp className="w-4 h-4 mr-2 text-[#0E2D33]" />
                            Quick Suggestions
                          </h3>
                          <div className="space-y-2">
                            {searchSuggestions.map((suggestion, index) => (
                              <button
                                key={index}
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="w-full text-left p-2 hover:bg-[#FFF5F0] rounded-lg transition-colors duration-200 flex items-center space-x-3"
                              >
                                <div className="w-8 h-8 bg-gradient-to-br from-[#0E2D33] to-[#FF8C00] rounded-full flex items-center justify-center">
                                  <FiMapPin className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{suggestion.name}</p>
                                  <p className="text-xs text-gray-500">{suggestion.category}</p>
                                </div>
                                {suggestion.trending && (
                                  <span className="ml-auto text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full font-medium">
                                    Trending
                                  </span>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Search Results */}
                      {searchResults.length > 0 && (
                        <div className="p-4">
                          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                            <FiSearch className="w-4 h-4 mr-2 text-[#0E2D33]" />
                            Search Results ({searchResults.length})
                          </h3>
                          <div className="space-y-3">
                            {searchResults.map((result, index) => (
                              <div
                                key={result._id}
                                onClick={() => handleSearchResultClick(result)}
                                className="group p-3 hover:bg-gradient-to-r hover:from-[#FFF5F0] hover:to-[#FFECE0] cursor-pointer rounded-xl border border-transparent hover:border-[#0E2D33]/20 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
                              >
                                <div className="flex items-center space-x-4">
                                  <div className="flex-shrink-0 relative">
                                    <img
                                      src={
                                        result.images?.cardImage ||
                                        (result.images?.length > 0
                                          ? result.images[0]
                                          : "/placeholder.svg?height=64&width=64&query=travel destination")
                                      }
                                      alt={result.name}
                                      className="w-16 h-16 object-cover rounded-lg shadow-sm group-hover:shadow-md transition-all duration-300"
                                    />
                                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#0E2D33] rounded-full flex items-center justify-center">
                                      <span className="text-xs font-bold text-white">{index + 1}</span>
                                    </div>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between">
                                      <div className="flex-1">
                                        <h4 className="font-semibold text-gray-900 group-hover:text-[#0E2D33] transition-colors duration-300 text-sm truncate">
                                          {result.name}
                                        </h4>
                                        <div className="flex items-center space-x-2 mt-1">
                                          <span className="text-xs text-gray-600 flex items-center">
                                            <FiMapPin className="w-3 h-3 mr-1 text-gray-400" />
                                            {result.location}
                                          </span>
                                          {result.category && (
                                            <span className="text-xs bg-[#0E2D33]/10 text-[#0E2D33] px-2 py-1 rounded-full font-medium">
                                              {typeof result.category === "object"
                                                ? result.category.name
                                                : result.category}
                                            </span>
                                          )}
                                        </div>
                                        <div className="flex items-center space-x-3 mt-2">
                                          <div className="flex items-center space-x-1">
                                            <FiStar className="w-3 h-3 text-yellow-400 fill-current" />
                                          <span className="text-xs font-medium text-gray-700">{getRandomRating()}</span>
                                          <span className="text-xs text-gray-500">({getRandomReviews()} reviews)</span>
                                          </div>
                                          {result.duration && (
                                            <div className="flex items-center space-x-1">
                                              <FiClock className="w-3 h-3 text-gray-400" />
                                              <span className="text-xs text-gray-600">{result.duration}</span>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                      <div className="flex flex-col items-end ml-3">
                                        {result.offerPrice && (
                                          <div className="text-right">
                                          <Price amountINR={result.offerPrice} />
                                            {result.originalPrice && result.offerPrice !== result.originalPrice && (
                                              <div className="flex items-center space-x-1">
                                                <span className="text-xs text-gray-500 line-through">
                                                  <Price amountINR={result.originalPrice} />
                                                </span>
                                                {result.originalPrice &&
                                                  result.offerPrice &&
                                                  result.originalPrice > result.offerPrice && (
                                                    <span className="text-xs bg-green-100 text-green-600 px-1 py-0.5 rounded font-medium">
                                                      {Math.round(
                                                        ((result.originalPrice - result.offerPrice) /
                                                          result.originalPrice) *
                                                          100,
                                                      )}
                                                      % OFF
                                                    </span>
                                                  )}
                                              </div>
                                            )}
                                          </div>
                                        )}
                                        <div className="flex items-center space-x-1 mt-1">
                                          <FiUsers className="w-3 h-3 text-gray-400" />
                                          <span className="text-xs text-gray-600">Group Size: 8-15</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Recent Searches */}
                      {!searchQuery && recentSearches.length > 0 && (
                        <div className="p-4 border-t border-gray-100">
                          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                            <FiClock className="w-4 h-4 mr-2 text-[#0E2D33]" />
                            Recent Searches
                          </h3>
                          <div className="space-y-2">
                            {recentSearches.slice(0, 3).map((recent, index) => (
                              <button
                                key={index}
                                onClick={() => handleSearchResultClick(recent)}
                                className="w-full text-left p-2 hover:bg-[#FFF5F0] rounded-lg transition-colors duration-200 flex items-center space-x-3"
                              >
                                <img
                                  src={recent.images?.cardImage || "/placeholder.svg?height=32&width=32"}
                                  alt={recent.name}
                                  className="w-8 h-8 object-cover rounded-lg"
                                />
                                <div className="flex-1">
                                  <p className="text-sm font-medium text-gray-900">{recent.name}</p>
                                  <p className="text-xs text-gray-500">{recent.location}</p>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Popular Destinations */}
                      {!searchQuery && !recentSearches.length && (
                        <div className="p-4">
                          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                            <FiTrendingUp className="w-4 h-4 mr-2 text-[#0E2D33]" />
                            Popular Destinations
                          </h3>
                          <div className="grid grid-cols-2 gap-2">
                            {popularDestinations.slice(0, 6).map((dest, index) => (
                              <button
                                key={index}
                                onClick={() => handleSuggestionClick(dest)}
                                className="p-3 text-left hover:bg-[#FFF5F0] rounded-lg transition-colors duration-200 border border-gray-100 hover:border-[#0E2D33]/20"
                              >
                                <p className="text-sm font-medium text-gray-900">{dest.name}</p>
                                <p className="text-xs text-gray-500">{dest.category}</p>
                                {dest.trending && (
                                  <span className="inline-block mt-1 text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">
                                    🔥 Trending
                                  </span>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* No Results */}
                      {searchQuery.length > 2 && searchResults.length === 0 && !isLoading && (
                        <div className="p-6 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                            <FiSearch className="w-8 h-8 text-gray-400" />
                          </div>
                          <p className="text-gray-500 text-sm font-medium">No results found for "{searchQuery}"</p>
                          <p className="text-xs text-gray-400 mt-1">Try different keywords or check spelling</p>
                          <div className="mt-4">
                            <p className="text-xs text-gray-500 mb-2">Popular searches:</p>
                            <div className="flex flex-wrap gap-2 justify-center">
                              {popularDestinations.slice(0, 4).map((dest, index) => (
                                <button
                                  key={index}
                                  onClick={() => handleSuggestionClick(dest)}
                                  className="text-xs bg-gray-100 hover:bg-[#FFF5F0] text-gray-700 px-3 py-1 rounded-full transition-colors"
                                >
                                  {dest.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

                    {user ? (
                      <>
                {/* Notifications */}
                <Dropdown
                  isOpen={activeDropdown === "notifications"}
                  onOpenChange={(open) => setActiveDropdown(open ? "notifications" : null)}
                  trigger={
                    <Button
                      variant="ghost"
                      size="sm"
                      className="relative hover:scale-110 transition-transform duration-300 h-9 w-9 p-0"
                    >
                      <Bell className="w-4 h-4" />
                      {unreadNotifications > 0 && (
                        <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs animate-pulse bg-red-500 border-2 border-white">
                          {unreadNotifications}
                        </Badge>
                      )}
                    </Button>
                  }
                >
                  <div className="w-80 p-2">
                    <div className="flex items-center justify-between px-3 py-2">
                      <span className="font-semibold">Notifications</span>
                      {unreadNotifications > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          {unreadNotifications} new
                        </Badge>
                    )}
                  </div>
                    <div className="border-t border-gray-100 my-2" />
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.slice(0, 5).map((notification) => (
                        <div
                          key={notification.id}
                          className="flex items-start gap-3 p-3 cursor-pointer hover:bg-gray-50 rounded-lg mx-1"
                        >
                          <div
                            className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                              !notification.read ? "bg-[#0E2D33]" : "bg-gray-300"
                            }`}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{notification.title}</p>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{notification.message}</p>
                            <p className="text-xs text-gray-400 mt-1">{notification.timestamp?.toLocaleTimeString()}</p>
              </div>
            </div>
                      ))}
          </div>
                                </div>
                </Dropdown>

                {/* User Profile */}
                <Dropdown
                  isOpen={activeDropdown === "profile"}
                  onOpenChange={(open) => setActiveDropdown(open ? "profile" : null)}
                  trigger={
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2 px-2 hover:scale-105 transition-transform duration-300 h-9"
                    >
                      <Avatar
                        src={user?.avatar}
                        alt={user?.name || "User"}
                        fallback={user?.name?.charAt(0) || "U"}
                        className="w-7 h-7 ring-2 ring-transparent hover:ring-[#0E2D33] transition-all duration-300"
                      />
                      <div className="hidden xl:block text-left">
                        <p className="text-sm font-medium leading-none">{user?.name}</p>
                        {user?.membershipLevel && (
                          <p className="text-xs text-gray-500 capitalize mt-0.5">{user?.membershipLevel} Member</p>
                              )}
                  </div>
                      <ChevronDown className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  }
                >
                  <div className="w-56 p-2">
                    <div className="px-3 py-2">
                      <div className="flex items-center gap-3">
                        <Avatar
                          src={user?.avatar}
                          alt={user?.name || "User"}
                          fallback={user?.name?.charAt(0) || "U"}
                          className="w-8 h-8"
                        />
                            <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{user?.name}</p>
                          <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                          {user?.membershipLevel && (
                            <Badge variant="outline" className="text-xs mt-1 capitalize">
                              {user?.membershipLevel}
                            </Badge>
                                )}
                              </div>
                                </div>
                                  </div>
                    <div className="border-t border-gray-100 my-2" />
                    <Link to="/profile" className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg mx-1">
                      <UserIcon className="w-4 h-4" />
                      <span>Profile</span>
                    </Link>
                    <Link to="/bookings" className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg mx-1">
                      <Calendar className="w-4 h-4" />
                      <span>My Bookings</span>
                    </Link>
                    <Link to="/wishlist" className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg mx-1">
                      <Heart className="w-4 h-4" />
                      <span>Wishlist</span>
                    </Link>
                    <Link to="/settings" className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg mx-1">
                      <Settings className="w-4 h-4" />
                      <span>Settings</span>
                    </Link>
                    <div className="border-t border-gray-100 my-2" />
                        <button
                          onClick={handleLogout}
                      className="flex items-center gap-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg mx-1 w-full text-left"
                        >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                        </button>
                              </div>
                </Dropdown>
                      </>
                    ) : (
                            <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  onClick={() => navigate("/login")}
                  className="hover:scale-105 transition-transform duration-300 h-9 px-4"
                        >
                          Sign In
                </Button>
                <Button
                  onClick={() => navigate("/signup")}
                  className="hover:scale-105 transition-transform duration-300 h-9 px-4"
                        >
                          Sign Up
                </Button>
                            </div>
                            )}
                          </div>

         
          </div>
    </header>

    </>
  )
}

export default Navbar

const Button = ({ children, className = "", variant = "default", size = "default", disabled = false, ...props }) => {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"

  const variants = {
    default: "bg-[#0E2D33] hover:bg-[#0E2D33]/90 text-white shadow-sm hover:shadow-md focus:ring-[#0E2D33] rounded-lg",
    outline:
      "border border-[#0E2D33] text-[#0E2D33] hover:bg-[#0E2D33]/10 bg-transparent focus:ring-[#0E2D33] rounded-lg",
    ghost: "text-gray-600 hover:text-[#0E2D33] hover:bg-[#0E2D33]/10 focus:ring-[#0E2D33] rounded-lg",
  }

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    default: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} disabled={disabled} {...props}>
      {children}
    </button>
  )
}


