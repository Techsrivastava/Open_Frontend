"use client"
import { useState, useEffect, useRef } from "react"
import {
  MapPin,
  Clock,
  Mountain,
  Users,
  Star,
  CheckCircle,
  XCircle,
  Info,
  Backpack,
  Heart,
  Activity,
  Shield,
  Award,
  Camera,
  Compass,
} from "lucide-react"

const ScrollTabs = ({ packageData }) => {
  const [activeTab, setActiveTab] = useState("overview")
  const [showFullOverview, setShowFullOverview] = useState(false)
  const [showFullItinerary, setShowFullItinerary] = useState(false)
  const [showFullInclusions, setShowFullInclusions] = useState(false)
  const [showFullExclusions, setShowFullExclusions] = useState(false)
  const [isSticky, setIsSticky] = useState(false)

  // Refs for scroll spy
  const sectionRefs = useRef({})
  const tabsContainerRef = useRef(null)
  const containerRef = useRef(null)

  const tabs = [
    { id: "overview", label: "Overview", icon: <Info className="w-4 h-4" /> },
    { id: "itinerary", label: "Itinerary", icon: <MapPin className="w-4 h-4" /> },
    { id: "features", label: "Features", icon: <Star className="w-4 h-4" /> },
    { id: "things-to-carry", label: "Things to Carry", icon: <Backpack className="w-4 h-4" /> },
    { id: "fitness", label: "Fitness Requirements", icon: <Activity className="w-4 h-4" /> },
    { id: "inclusions", label: "Inclusions", icon: <CheckCircle className="w-4 h-4" /> },
    { id: "exclusions", label: "Exclusions", icon: <XCircle className="w-4 h-4" /> },
  ]

  // Enhanced scroll spy functionality with sticky detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200 // Offset for better UX

      // Check if tabs should be sticky
      if (containerRef.current) {
        const containerTop = containerRef.current.offsetTop
        setIsSticky(scrollPosition > containerTop)
      }

      // Find which section is currently in view
      let currentSection = "overview"

      Object.entries(sectionRefs.current).forEach(([sectionId, ref]) => {
        if (ref && ref.offsetTop <= scrollPosition) {
          currentSection = sectionId
        }
      })

      setActiveTab(currentSection)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Call once to set initial state
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Handle tab click with smooth scroll
  const handleTabClick = (tabId) => {
    setActiveTab(tabId)
    const targetRef = sectionRefs.current[tabId]
    if (targetRef) {
      const offsetTop = targetRef.offsetTop - 120 // Account for sticky header
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  }

  const formatText = (text, showFull, toggleFunction) => {
    if (!text) return "Information not available"

    const words = text.split(" ")
    const shouldTruncate = words.length > 50

    if (!shouldTruncate || showFull) {
      return (
        <div>
          <p className="text-slate-700 leading-relaxed text-base">{text}</p>
          {shouldTruncate && (
            <button
              onClick={toggleFunction}
              className="mt-4 text-[#0E2D33] font-semibold hover:text-[#FF8744] transition-colors text-sm"
            >
              Show Less
            </button>
          )}
        </div>
      )
    }

    return (
      <div>
        <p className="text-slate-700 leading-relaxed text-base">{words.slice(0, 50).join(" ")}...</p>
        <button
          onClick={toggleFunction}
          className="mt-4 text-[#0E2D33] font-semibold hover:text-[#FF8744] transition-colors text-sm"
        >
          Read More
        </button>
      </div>
    )
  }

  // Get inclusions data - handle different possible data structures
  const getInclusions = () => {
    if (packageData?.included && Array.isArray(packageData.included)) {
      return packageData.included
    }
    if (packageData?.inclusions && Array.isArray(packageData.inclusions)) {
      return packageData.inclusions
    }
    if (packageData?.include && Array.isArray(packageData.include)) {
      return packageData.include
    }
    // Default inclusions if no data available
    return [
      "Professional trek leader and local guide",
      "All meals during the trek (breakfast, lunch, dinner)",
      "Accommodation in tents/guesthouses as per itinerary",
      "All necessary permits and entry fees",
      "First aid medical kit and oxygen cylinder",
      "Sleeping bags and mattresses",
      "Kitchen tent with cooking equipment",
      "Transportation from base camp to trek start point",
      "Porter services for common equipment",
      "Safety equipment and communication devices",
    ]
  }

  // Get exclusions data - handle different possible data structures
  const getExclusions = () => {
    if (packageData?.excluded && Array.isArray(packageData.excluded)) {
      return packageData.excluded
    }
    if (packageData?.exclusions && Array.isArray(packageData.exclusions)) {
      return packageData.exclusions
    }
    if (packageData?.exclude && Array.isArray(packageData.exclude)) {
      return packageData.exclude
    }
    // Default exclusions if no data available
    return [
      "Personal trekking equipment (shoes, clothes, backpack)",
      "Travel insurance",
      "Transportation to and from base camp",
      "Personal expenses and tips",
      "Meals during travel days",
      "Emergency evacuation costs",
      "Personal medications",
      "Laundry and telephone charges",
      "Any items not mentioned in inclusions",
      "GST and service charges",
    ]
  }

  const renderSection = (sectionId, content) => (
    <div key={sectionId} ref={(el) => (sectionRefs.current[sectionId] = el)} className="scroll-mt-32" id={sectionId}>
      {content}
    </div>
  )

  const overviewSection = (
    <div className="space-y-6 md:space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/80 rounded-xl flex items-center justify-center">
          <Info className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900">Adventure Overview</h2>
      </div>

      {/* Key Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
        <div className="bg-gradient-to-r from-[#0E2D33]/5 to-[#0E2D33]/10 rounded-xl p-4 md:p-6 border border-[#0E2D33]/20">
          <div className="flex items-center gap-3 mb-3">
            <Mountain className="w-5 h-5 md:w-6 md:h-6 text-[#0E2D33]" />
            <h3 className="font-bold text-slate-900 text-base md:text-lg">Difficulty Level</h3>
          </div>
          <p className="text-slate-700 text-sm md:text-base">
            {packageData?.trekInfo?.find((info) => info.title?.toLowerCase().includes("grade"))?.value || "Moderate"}
          </p>
        </div>

        <div className="bg-gradient-to-r from-[#FF8744]/5 to-[#FF8744]/10 rounded-xl p-4 md:p-6 border border-[#FF8744]/20">
          <div className="flex items-center gap-3 mb-3">
            <Clock className="w-5 h-5 md:w-6 md:h-6 text-[#FF8744]" />
            <h3 className="font-bold text-slate-900 text-base md:text-lg">Best Season</h3>
          </div>
          <p className="text-slate-700 text-sm md:text-base">
            {packageData?.trekInfo?.find((info) => info.title?.toLowerCase().includes("season"))?.value ||
              "April to June, September to November"}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-slate-100">
        <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Compass className="w-5 h-5 text-[#0E2D33]" />
          About This Journey
        </h3>
        {formatText(
          packageData?.description ||
            packageData?.overview ||
            "Kedarnath, possibly the most well known and widely travelled dham in our itinerary. According to old legends, Kedarnath is the place where Lord Shiva granted the Pandavas redemption after many prayers and requests, upon the end of the Kurukshetra war. 'Kedar' is one of the many other alternative names for Lord Shiva. Kedarnath is dedicated to Lord Shiva and it is also the abode of the northernmost Jyotirlinga. The Kedarnath shrine boasts the entire robust Kedarnath mountain range in the background, and is situated at one of the most majestic locations possible.",
          showFullOverview,
          () => setShowFullOverview(!showFullOverview),
        )}
      </div>
    </div>
  )

  const itinerarySection = (
    <div className="space-y-6 md:space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/80 rounded-xl flex items-center justify-center">
          <MapPin className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900">Day-by-Day Itinerary</h2>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        {packageData?.itinerary && packageData.itinerary.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {packageData.itinerary.slice(0, showFullItinerary ? packageData.itinerary.length : 5).map((day, index) => (
              <div key={index} className="p-4 md:p-6 hover:bg-slate-50 transition-colors">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/80 rounded-full flex items-center justify-center text-white font-bold text-sm md:text-base">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base md:text-lg font-bold text-slate-900 mb-2 leading-tight">
                      Day {index + 1}: {day.title || `Day ${index + 1}`}
                    </h3>
                    <p className="text-slate-700 leading-relaxed text-sm md:text-base">
                      {day.description || day.details}
                    </p>
                    {day.altitude && (
                      <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-[#0E2D33]/10 rounded-full">
                        <Mountain className="w-4 h-4 text-[#0E2D33]" />
                        <span className="text-xs md:text-sm font-medium text-[#0E2D33]">Altitude: {day.altitude}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-6 md:p-8 text-center">
            <MapPin className="w-12 h-12 md:w-16 md:h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-base md:text-lg font-semibold text-slate-900 mb-2">Detailed Itinerary</h3>
            <p className="text-slate-600 text-sm md:text-base">
              Complete day-by-day itinerary will be shared upon booking confirmation.
            </p>
          </div>
        )}

        {packageData?.itinerary && packageData.itinerary.length > 5 && (
          <div className="p-4 md:p-6 bg-slate-50 border-t border-slate-100">
            <button
              onClick={() => setShowFullItinerary(!showFullItinerary)}
              className="w-full py-3 px-6 bg-[#0E2D33] text-white rounded-xl font-semibold hover:bg-[#FF8744] transition-colors text-sm md:text-base"
            >
              {showFullItinerary ? "Show Less" : `View All ${packageData.itinerary.length} Days`}
            </button>
          </div>
        )}
      </div>
    </div>
  )

  const featuresSection = (
    <div className="space-y-6 md:space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-[#FF8744] to-[#FF8744]/80 rounded-xl flex items-center justify-center">
          <Star className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900">Special Features</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {/* Highlights */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-slate-100">
          <h3 className="text-base md:text-lg font-bold text-slate-900 mb-4 md:mb-6 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#FF8744]" />
            Trek Highlights
          </h3>
          <div className="space-y-3 md:space-y-4">
            {packageData?.highlights?.length > 0 ? (
              packageData.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#FF8744] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed">{highlight}</p>
                </div>
              ))
            ) : (
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#FF8744] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed">
                    Sacred pilgrimage to Lord Shiva's abode
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#FF8744] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed">One of the 12 Jyotirlingas</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#FF8744] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed">
                    Stunning Himalayan mountain views
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#FF8744] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed">Ancient temple architecture</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Unique Experiences */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-slate-100">
          <h3 className="text-base md:text-lg font-bold text-slate-900 mb-4 md:mb-6 flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#0E2D33]" />
            Unique Experiences
          </h3>
          <div className="space-y-3 md:space-y-4">
            <div className="flex items-center gap-3 p-3 md:p-4 bg-slate-50 rounded-lg">
              <Mountain className="w-5 h-5 text-[#0E2D33] flex-shrink-0" />
              <span className="text-slate-700 text-sm md:text-base">Breathtaking mountain views</span>
            </div>
            <div className="flex items-center gap-3 p-3 md:p-4 bg-slate-50 rounded-lg">
              <Camera className="w-5 h-5 text-[#0E2D33] flex-shrink-0" />
              <span className="text-slate-700 text-sm md:text-base">Photography opportunities</span>
            </div>
            <div className="flex items-center gap-3 p-3 md:p-4 bg-slate-50 rounded-lg">
              <Users className="w-5 h-5 text-[#0E2D33] flex-shrink-0" />
              <span className="text-slate-700 text-sm md:text-base">Cultural interactions</span>
            </div>
            <div className="flex items-center gap-3 p-3 md:p-4 bg-slate-50 rounded-lg">
              <Heart className="w-5 h-5 text-[#0E2D33] flex-shrink-0" />
              <span className="text-slate-700 text-sm md:text-base">Spiritual journey</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const thingsToCarrySection = (
    <div className="space-y-6 md:space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/80 rounded-xl flex items-center justify-center">
          <Backpack className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900">Packing Checklist</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {/* Essential Items */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-slate-100">
          <h3 className="text-base md:text-lg font-bold text-slate-900 mb-4 md:mb-6 flex items-center gap-2">
            <Shield className="w-5 h-5 text-red-500" />
            Essential Items
          </h3>
          <div className="space-y-3 md:space-y-4">
            {[
              "Trekking shoes with good grip",
              "Warm clothing layers",
              "Rain jacket/poncho",
              "Personal first aid kit",
              "Water bottles (2L capacity)",
              "Headlamp with extra batteries",
              "Sunglasses and sunscreen",
              "Personal medications",
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 text-sm md:text-base leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Items */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-slate-100">
          <h3 className="text-base md:text-lg font-bold text-slate-900 mb-4 md:mb-6 flex items-center gap-2">
            <Star className="w-5 h-5 text-[#FF8744]" />
            Recommended Items
          </h3>
          <div className="space-y-3 md:space-y-4">
            {[
              "Trekking poles",
              "Power bank",
              "Camera with extra batteries",
              "Snacks and energy bars",
              "Personal toiletries",
              "Quick-dry towel",
              "Plastic bags for wet clothes",
              "Cash for personal expenses",
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <Star className="w-5 h-5 text-[#FF8744] flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 text-sm md:text-base leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#0E2D33]/5 to-[#FF8744]/5 rounded-2xl p-6 md:p-8 border border-slate-200">
        <div className="flex items-start gap-3">
          <Info className="w-6 h-6 text-[#0E2D33] flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-slate-900 mb-2 text-base md:text-lg">Important Note</h4>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed">
              A detailed packing list will be shared with you after booking confirmation. Weather conditions may require
              additional items, which will be communicated beforehand.
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  const fitnessSection = (
    <div className="space-y-6 md:space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-[#FF8744] to-[#FF8744]/80 rounded-xl flex items-center justify-center">
          <Activity className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900">Fitness Requirements</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {/* Fitness Level */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-slate-100">
          <h3 className="text-base md:text-lg font-bold text-slate-900 mb-4 md:mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#0E2D33]" />
            Required Fitness Level
          </h3>
          <div className="space-y-4">
            <div className="p-4 md:p-6 bg-gradient-to-r from-[#0E2D33]/5 to-[#0E2D33]/10 rounded-lg border border-[#0E2D33]/20">
              <p className="font-semibold text-[#0E2D33] mb-2 text-sm md:text-base">
                {packageData?.trekInfo?.find((info) => info.title?.toLowerCase().includes("fitness"))?.value ||
                  "Moderate Fitness Required"}
              </p>
              <p className="text-slate-700 text-xs md:text-sm">
                You should be able to walk 5-6 hours daily with a backpack
              </p>
            </div>
          </div>
        </div>

        {/* Preparation Tips */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-slate-100">
          <h3 className="text-base md:text-lg font-bold text-slate-900 mb-4 md:mb-6 flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            Preparation Tips
          </h3>
          <div className="space-y-3 md:space-y-4">
            {[
              "Start cardio exercises 4-6 weeks before",
              "Practice walking with a loaded backpack",
              "Strengthen leg muscles with squats and lunges",
              "Improve stamina with regular jogging",
              "Practice breathing exercises",
            ].map((tip, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-slate-700 text-sm md:text-base leading-relaxed">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-6 md:p-8 border border-red-200">
        <div className="flex items-start gap-3">
          <Shield className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-slate-900 mb-2 text-base md:text-lg">Medical Clearance</h4>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed">
              Consult your doctor before the trek, especially if you have any pre-existing medical conditions. Carry all
              necessary medications and inform our team about any health concerns.
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  const inclusionsSection = (
    <div className="space-y-6 md:space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
          <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900">What's Included</h2>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="p-6 md:p-8">
          {(() => {
            const inclusions = getInclusions()
            return (
              <div className="space-y-4 md:space-y-6">
                {inclusions.slice(0, showFullInclusions ? inclusions.length : 8).map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 md:p-6 bg-green-50 rounded-lg border border-green-100"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 leading-relaxed text-sm md:text-base">{item}</span>
                  </div>
                ))}

                {inclusions.length > 8 && (
                  <div className="pt-4 border-t border-slate-100">
                    <button
                      onClick={() => setShowFullInclusions(!showFullInclusions)}
                      className="w-full py-3 px-6 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors text-sm md:text-base"
                    >
                      {showFullInclusions ? "Show Less" : `View All ${inclusions.length} Inclusions`}
                    </button>
                  </div>
                )}
              </div>
            )
          })()}
        </div>
      </div>
    </div>
  )

  const exclusionsSection = (
    <div className="space-y-6 md:space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center">
          <XCircle className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900">What's Not Included</h2>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="p-6 md:p-8">
          {(() => {
            const exclusions = getExclusions()
            return (
              <div className="space-y-4 md:space-y-6">
                {exclusions.slice(0, showFullExclusions ? exclusions.length : 8).map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 md:p-6 bg-red-50 rounded-lg border border-red-100"
                  >
                    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 leading-relaxed text-sm md:text-base">{item}</span>
                  </div>
                ))}

                {exclusions.length > 8 && (
                  <div className="pt-4 border-t border-slate-100">
                    <button
                      onClick={() => setShowFullExclusions(!showFullExclusions)}
                      className="w-full py-3 px-6 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-colors text-sm md:text-base"
                    >
                      {showFullExclusions ? "Show Less" : `View All ${exclusions.length} Exclusions`}
                    </button>
                  </div>
                )}
              </div>
            )
          })()}
        </div>
      </div>

      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 md:p-8 border border-amber-200">
        <div className="flex items-start gap-3">
          <Info className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-slate-900 mb-2 text-base md:text-lg">Budget Planning</h4>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed">
              Plan for additional expenses like personal gear, meals during travel days, tips for guides and porters,
              and emergency expenses. We recommend carrying extra cash for unforeseen circumstances.
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div ref={containerRef} className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
      {/* Enhanced Sticky Tab Navigation */}
      <div
        className={`sticky top-0 z-50 border-b border-slate-100 transition-all duration-300 ${
          isSticky ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white"
        }`}
        ref={tabsContainerRef}
      >
        <div className="flex overflow-x-auto scrollbar-hide px-2 md:px-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`flex items-center gap-2 px-3 md:px-6 py-3 md:py-4 font-semibold text-xs md:text-sm whitespace-nowrap transition-all duration-300 border-b-3 min-w-max ${
                activeTab === tab.id
                  ? "text-[#0E2D33] border-[#0E2D33] bg-[#0E2D33]/5"
                  : "text-slate-600 border-transparent hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <span className="hidden sm:block">{tab.icon}</span>
              <span className="text-xs md:text-sm">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content - All sections rendered for scroll spy */}
      <div className="space-y-8 md:space-y-12 p-4 md:p-8">
        {renderSection("overview", overviewSection)}
        {renderSection("itinerary", itinerarySection)}
        {renderSection("features", featuresSection)}
        {renderSection("things-to-carry", thingsToCarrySection)}
        {renderSection("fitness", fitnessSection)}
        {renderSection("inclusions", inclusionsSection)}
        {renderSection("exclusions", exclusionsSection)}
      </div>
    </div>
  )
}

export default ScrollTabs
