"use client"

import { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Autoplay } from "swiper/modules"
import {
  FaRoute,
  FaTrain,
  FaPlane,
  FaCampground,
  FaUtensils,
  FaMountain,
  FaMapMarkerAlt,
  FaClock,
  FaChartLine,
  FaTachometerAlt,
  FaDumbbell,
} from "react-icons/fa"

// Import Swiper styles
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/navigation"
import "./info-section.css"

interface TrekInfo {
  title: string
  value: string
}

interface PackageInfoSectionProps {
  trekInfo: TrekInfo[]
  location?: string
}

const PackageInfoSection = ({ trekInfo, location }: PackageInfoSectionProps) => {
  const [activeTab, setActiveTab] = useState<string>("overview")

  const trekInfoArray = Array.isArray(trekInfo) ? trekInfo : []

  const getTrekInfoValue = (key: string) =>
    trekInfoArray.find((info) => info?.title?.trim().toLowerCase() === key)?.value ?? "Not specified"

  const details = [
    { icon: <FaTrain />, label: "Rail Head", value: getTrekInfoValue("rail head") },
    { icon: <FaMapMarkerAlt />, label: "Region", value: location ?? "Not specified" },
    { icon: <FaPlane />, label: "Airport", value: getTrekInfoValue("airport") },
    { icon: <FaCampground />, label: "Base Camp", value: getTrekInfoValue("base camp") },
    { icon: <FaClock />, label: "Best Season", value: getTrekInfoValue("best season") },
    { icon: <FaMapMarkerAlt />, label: "Service From", value: getTrekInfoValue("service from") },
    { icon: <FaChartLine />, label: "Grade", value: getTrekInfoValue("grade") },
    { icon: <FaCampground />, label: "Stay", value: getTrekInfoValue("stay") },
    { icon: <FaRoute />, label: "Trail Type", value: getTrekInfoValue("trail type") },
    { icon: <FaClock />, label: "Duration", value: getTrekInfoValue("duration") },
    { icon: <FaUtensils />, label: "Meals", value: getTrekInfoValue("meal") },
    { icon: <FaMountain />, label: "Maximum Altitude", value: getTrekInfoValue("maximum altitude") },
    { icon: <FaTachometerAlt />, label: "Approx Trekking KM", value: getTrekInfoValue("approx trekking km") },
    { icon: <FaDumbbell />, label: "Fitness Required", value: getTrekInfoValue("fitnessrequired") },
  ]

  // Group details into categories for better organization
  const categories = {
    location: details.slice(0, 3),
    accommodation: details.slice(3, 8),
    trekDetails: details.slice(8, 14),
  }

  return (
    <div className="info-section bg-white rounded-xl shadow-md overflow-hidden">
      {/* Desktop Tabs */}
      <div className="hidden md:flex border-b">
        <button
          className={`px-6 py-4 font-medium text-sm transition-colors ${activeTab === "overview" ? "text-[#0E2D33] border-b-2 border-[#0E2D33]" : "text-gray-600 hover:text-gray-900"}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>
        <button
          className={`px-6 py-4 font-medium text-sm transition-colors ${activeTab === "details" ? "text-[#0E2D33] border-b-2 border-[#0E2D33]" : "text-gray-600 hover:text-gray-900"}`}
          onClick={() => setActiveTab("details")}
        >
          Trek Details
        </button>
        <button
          className={`px-6 py-4 font-medium text-sm transition-colors ${activeTab === "accommodation" ? "text-[#0E2D33] border-b-2 border-[#0E2D33]" : "text-gray-600 hover:text-gray-900"}`}
          onClick={() => setActiveTab("accommodation")}
        >
          Accommodation
        </button>
      </div>

      {/* Mobile Swiper Tabs */}
      <div className="md:hidden">
        <Swiper slidesPerView={3} spaceBetween={0} modules={[]} className="tab-swiper">
          <SwiperSlide>
            <button
              className={`w-full px-4 py-3 font-medium text-sm transition-colors ${activeTab === "overview" ? "text-[#0E2D33] border-b-2 border-[#0E2D33]" : "text-gray-600"}`}
              onClick={() => setActiveTab("overview")}
            >
              Overview
            </button>
          </SwiperSlide>
          <SwiperSlide>
            <button
              className={`w-full px-4 py-3 font-medium text-sm transition-colors ${activeTab === "details" ? "text-[#0E2D33] border-b-2 border-[#0E2D33]" : "text-gray-600"}`}
              onClick={() => setActiveTab("details")}
            >
              Trek Details
            </button>
          </SwiperSlide>
          <SwiperSlide>
            <button
              className={`w-full px-4 py-3 font-medium text-sm transition-colors ${activeTab === "accommodation" ? "text-[#0E2D33] border-b-2 border-[#0E2D33]" : "text-gray-600"}`}
              onClick={() => setActiveTab("accommodation")}
            >
              Accommodation
            </button>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Content Area */}
      <div className="p-4 md:p-6">
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800">Trek Overview</h2>

            {/* Featured Info Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {details.slice(0, 4).map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-100 hover:shadow-md transition-all duration-300 flex flex-col items-center text-center"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FFF5F0] flex items-center justify-center text-[#0E2D33] mb-2">
                    {item.icon}
                  </div>
                  <h3 className="font-medium text-sm text-gray-700">{item.label}</h3>
                  <p className="text-sm text-gray-600 mt-1">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Mobile Swiper for All Info Cards */}
            <div className="md:hidden">
              <h3 className="text-lg font-semibold mb-3">Trek Information</h3>
              <Swiper
                slidesPerView={1.2}
                spaceBetween={12}
                pagination={{
                  clickable: true,
                  dynamicBullets: true,
                }}
                modules={[Pagination, Autoplay]}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                className="info-swiper"
              >
                {details.slice(4).map((item, index) => (
                  <SwiperSlide key={index}>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-100 h-full">
                      <div className="flex items-center text-[#0E2D33] mb-2">
                        {item.icon}
                        <span className="ml-2 font-medium text-sm text-gray-700">{item.label}</span>
                      </div>
                      <p className="text-sm text-gray-600">{item.value}</p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Desktop Grid for All Info Cards */}
            <div className="hidden md:block">
              <h3 className="text-lg font-semibold mb-3">Trek Information</h3>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                {details.slice(4).map((item, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-lg p-3 hover:shadow-md transition-shadow duration-300 border border-gray-100"
                  >
                    <div className="flex items-center text-[#0E2D33] mb-2">
                      {item.icon}
                      <span className="ml-2 font-medium text-sm text-gray-700">{item.label}</span>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Trek Details Tab */}
        {activeTab === "details" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800">Trek Details</h2>

            {/* Mobile Swiper for Trek Details */}
            <div className="md:hidden">
              <Swiper
                slidesPerView={1.2}
                spaceBetween={12}
                pagination={{
                  clickable: true,
                }}
                modules={[Pagination]}
                className="info-swiper"
              >
                {categories.trekDetails.map((item, index) => (
                  <SwiperSlide key={index}>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-100 h-full">
                      <div className="flex items-center text-[#0E2D33] mb-2">
                        {item.icon}
                        <span className="ml-2 font-medium text-sm text-gray-700">{item.label}</span>
                      </div>
                      <p className="text-sm text-gray-600">{item.value}</p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Desktop Grid for Trek Details */}
            <div className="hidden md:grid grid-cols-3 gap-4">
              {categories.trekDetails.map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow duration-300 border border-gray-100"
                >
                  <div className="flex items-center text-[#0E2D33] mb-2">
                    {item.icon}
                    <span className="ml-2 font-medium text-gray-700">{item.label}</span>
                  </div>
                  <p className="text-gray-600">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Accommodation Tab */}
        {activeTab === "accommodation" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800">Accommodation & Location</h2>

            {/* Mobile Swiper for Accommodation */}
            <div className="md:hidden">
              <Swiper
                slidesPerView={1.2}
                spaceBetween={12}
                pagination={{
                  clickable: true,
                }}
                modules={[Pagination]}
                className="info-swiper"
              >
                {[...categories.location, ...categories.accommodation].map((item, index) => (
                  <SwiperSlide key={index}>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-100 h-full">
                      <div className="flex items-center text-[#0E2D33] mb-2">
                        {item.icon}
                        <span className="ml-2 font-medium text-sm text-gray-700">{item.label}</span>
                      </div>
                      <p className="text-sm text-gray-600">{item.value}</p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Desktop Grid for Accommodation */}
            <div className="hidden md:grid grid-cols-3 gap-4">
              {[...categories.location, ...categories.accommodation].map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow duration-300 border border-gray-100"
                >
                  <div className="flex items-center text-[#0E2D33] mb-2">
                    {item.icon}
                    <span className="ml-2 font-medium text-gray-700">{item.label}</span>
                  </div>
                  <p className="text-gray-600">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PackageInfoSection
