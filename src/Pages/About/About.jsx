"use client"

import { useState, useEffect } from "react"
import { Heart, MapPin, Mountain, MoonIcon as Om, Users, Coffee, Tent, Hospital, Home, Car, Flag } from "lucide-react"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Link } from "react-router-dom"
import SEO from "../../components/SEO/SEO";
import { generateAboutPageSEO } from "../../utils/seoUtils";
import aboutImage from "../../assets/WhatsApp Image 2025-06-20 at 15.30.00.jpeg";
import aboutHero from '../../assets/WhatsApp Image 2025-06-20 at 15.30.00.jpeg';
import Price from "../../Price";

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState({
    hero: false,
    story: false,
    values: false,
    team: false,
    testimonials: false,
  })

  const [packages, setPackages] = useState([]);
  const [loadingPackages, setLoadingPackages] = useState(true);

  const seoData = generateAboutPageSEO();

  useEffect(() => {
    setIsVisible({
      hero: true,
      story: true,
      values: true,
      team: true,
      testimonials: true,
    })

    const fetchPackages = async () => {
      try {
        setLoadingPackages(true);
        const response = await fetch('https://openbacken-production.up.railway.app/api/packages');
        const data = await response.json();
        if (data.success) {
          setPackages(data.data);
        }
      } catch (err) {
        // Optionally handle error
      } finally {
        setLoadingPackages(false);
      }
    };
    fetchPackages();
  }, [])

  const testimonials = [
    {
      name: "Rohit Sharma",
      location: "Delhi, India",
      text: "Amazing experience! The team was professional and the trek was well organized. Highly recommended.",
    },
    {
      name: "Priya Singh",
      location: "Mumbai, India",
      text: "The best travel company I have ever booked with. The guides were knowledgeable and friendly.",
    },
    {
      name: "John Doe",
      location: "London, UK",
      text: "A truly unforgettable journey. The food, the people, the scenery—everything was perfect!",
    },
    {
      name: "Amit Patel",
      location: "Ahmedabad, India",
      text: "Excellent service and great attention to detail. Will definitely travel with Open Door Expeditions again!",
    },
    {
      name: "Emily Brown",
      location: "Sydney, Australia",
      text: "Our family trip was seamless and memorable. Thank you for making it so special!",
    },
    {
      name: "Suresh Kumar",
      location: "Chennai, India",
      text: "Very professional and friendly staff. The itinerary was well planned and executed.",
    },
  ]

  return (
    <>
      <SEO {...seoData} />
      <div className="bg-white">
        {/* Hero Section */}
        <section
          className="relative bg-cover bg-center h-[50vh]"
          style={{ backgroundImage: "url('https://images.pexels.com/photos/691668/pexels-photo-691668.jpeg?auto=compress&cs=tinysrgb&w=1200')" }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div
              className={`max-w-3xl transition-all duration-1000 ${isVisible.hero ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">Discover the Soul of India</h1>
              <p className="text-xl text-white mb-6">Creating extraordinary journeys across India since 2016</p>
              <button className="bg-[#0E2D33] text-white px-6 py-3 rounded-md text-lg font-medium transition-all duration-300 hover:bg-[#FF8744] hover:shadow-lg transform hover:-translate-y-1">
                Explore Our Journeys
              </button>
            </div>
          </div>
        </section>

    {/* Our Story Section */}
<section className="py-8 md:py-12">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div
        className={`transition-all duration-1000 delay-300 ${
          isVisible.story ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#0E2D33] mb-4">Our Story</h2>
        <p className="text-gray-600 mb-4">
          At <strong>Open Door Expeditions</strong>, At Open Door Expeditions, we believe that the mountains aren’t just places to visit—they’re homes to stories, cultures, and untold adventures waiting to be lived. Based in the heart of Uttarkashi, we are a passionate team of local guides, trekkers, and travel dreamers who have grown up walking the ancient trails of the Himalayas.
        </p>
        <p className="text-gray-600 mb-4">
         With Open Door Expeditions, you're not just trekking—you’re becoming a part of a living culture. Every step you take with us helps empower Himalayan communities, preserve fragile ecosystems, and open doors to meaningful travel.
        </p>
        <ul className="list-disc ml-5 mt-3 space-y-2 text-gray-600">
          <li>
           Local expertise with global service quality
          </li>
          <li>
           Trained and certified trek leaders
          </li>
          <li>
          Focus on sustainable, leave-no-trace trekking
          </li>
          <li>
           Community-first: 10% of our profits go toward village schools and women-led businesses


          </li>
          <li>
           24x7 support from booking to return


          </li>
        </ul>
      </div>
      <div className={""}>
        <img
          src={aboutImage}
          alt="Spiritual India landscape"
          className="w-full h-full object-cover rounded-xl shadow-lg"
          width={600}
          height={800}
        />
      </div>
    </div>
  </div>
</section>



        <section className="py-8 md:py-12 bg-[#FFFAF5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0E2D33] mb-2">Team and Facilities</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Everything you need for a safe, comfortable and memorable journey through India
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Trek Leaders */}
            <div className="bg-white p-5 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-[#FFF5F0]">
              <div className="bg-[#FFF5F0] p-3 rounded-full w-16 h-16 flex items-center justify-center mb-3">
                <Flag className="h-8 w-8 text-[#0E2D33]" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Trek Leaders</h3>
              <p className="text-gray-600 text-sm">
                Certified guides with extensive knowledge of local culture, history, and safety protocols to ensure an
                enriching journey.
              </p>
            </div>
            {/* Team */}
            <div className="bg-white p-5 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-[#FFF5F0]">
              <div className="bg-[#FFF5F0] p-3 rounded-full w-16 h-16 flex items-center justify-center mb-3">
                <Users className="h-8 w-8 text-[#0E2D33]" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Support Team</h3>
              <p className="text-gray-600 text-sm">
                Every journey includes local guides, cooks, and helpers who provide authentic insights and ensure your
                comfort.
              </p>
            </div>
            {/* Food */}
            <div className="bg-white p-5 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-[#FFF5F0]">
              <div className="bg-[#FFF5F0] p-3 rounded-full w-16 h-16 flex items-center justify-center mb-3">
                <Coffee className="h-8 w-8 text-[#0E2D33]" />
                </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Cuisine</h3>
              <p className="text-gray-600 text-sm">
                Hygienic, energizing and primarily vegetarian food with authentic Indian flavors and occasional specialty
                dishes.
              </p>
            </div>
            {/* Equipment */}
            <div className="bg-white p-5 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-[#FFF5F0]">
              <div className="bg-[#FFF5F0] p-3 rounded-full w-16 h-16 flex items-center justify-center mb-3">
                <Tent className="h-8 w-8 text-[#0E2D33]" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Equipment</h3>
              <p className="text-gray-600 text-sm">
                High-quality sleeping, dining and comfort facilities with all necessary gear for various terrains and
                activities.
              </p>
            </div>
            {/* Emergency Equipment */}
            <div className="bg-white p-5 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-[#FFF5F0]">
              <div className="bg-[#FFF5F0] p-3 rounded-full w-16 h-16 flex items-center justify-center mb-3">
                <Hospital className="h-8 w-8 text-[#0E2D33]" />
                </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Safety Gear</h3>
              <p className="text-gray-600 text-sm">
                Comprehensive first aid kits, emergency equipment, and communication devices for your safety and peace of
                mind.
              </p>
            </div>
            {/* High Altitude */}
            <div className="bg-white p-5 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-[#FFF5F0]">
              <div className="bg-[#FFF5F0] p-3 rounded-full w-16 h-16 flex items-center justify-center mb-3">
                <Mountain className="h-8 w-8 text-[#0E2D33]" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Specialized Gear</h3>
              <p className="text-gray-600 text-sm">
                Special equipment for challenging terrains and high-altitude locations to ensure comfort and safety
                throughout.
              </p>
            </div>
            {/* Accommodation */}
            <div className="bg-white p-5 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-[#FFF5F0]">
              <div className="bg-[#FFF5F0] p-3 rounded-full w-16 h-16 flex items-center justify-center mb-3">
                <Home className="h-8 w-8 text-[#0E2D33]" />
                </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Accommodation</h3>
              <p className="text-gray-600 text-sm">
                Carefully selected lodgings that blend comfort with authentic cultural experiences, from heritage hotels
                to luxury camps.
                </p>
              </div>
            {/* Transport */}
            <div className="bg-white p-5 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-[#FFF5F0]">
              <div className="bg-[#FFF5F0] p-3 rounded-full w-16 h-16 flex items-center justify-center mb-3">
                <Car className="h-8 w-8 text-[#0E2D33]" />
                </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Transport</h3>
              <p className="text-gray-600 text-sm">
                Comfortable and safe vehicles with experienced drivers for all transfers between destinations and
                activities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Journeys Section */}
        <section className="py-8 md:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0E2D33] mb-2">Our Journeys</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Discover the diverse experiences we offer across incredible India
              </p>
            </div>
            {loadingPackages ? (
              <div className="flex justify-center items-center min-h-[200px]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0E2D33]"></div>
              </div>
            ) : (
              <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
                {packages.slice(0, 12).map((pkg, idx) => (
                  <div
                    key={pkg._id}
                    className="mb-6 break-inside-avoid group relative rounded-2xl overflow-hidden bg-white border border-[#FFF5F0] shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fadeIn"
                    style={{ animationDelay: `${idx * 80}ms`, animationFillMode: 'both' }}
                  >
                    <div className="relative">
                      <img
                        src={pkg.images?.cardImage || pkg.images?.gallery?.[0] || '/placeholder.svg'}
                        alt={pkg.name}
                        className="w-full object-cover rounded-t-2xl group-hover:scale-105 transition-transform duration-500"
                        style={{ maxHeight: 350, minHeight: 180 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none"></div>
                      {/* Price Tag */}
                      <div className="absolute top-4 right-4 bg-white/90 text-[#0E2D33] font-bold px-4 py-1 rounded-full shadow-md text-sm z-20">
                        <Price amountINR={pkg.offerPrice} />
                  </div>
                </div>
                    <div className="p-5 flex flex-col justify-end">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-4">
                        {pkg.shortDescription || (pkg.description ? pkg.description.slice(0, 120) + (pkg.description.length > 120 ? '...' : '') : 'No description available.')}
                      </p>
                      <Link
                        to={`/packages/${pkg.slug}`}
                        className="inline-block bg-[#0E2D33] text-white px-5 py-2 rounded-lg font-semibold text-base shadow-lg hover:bg-[#FF8744] transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-8 md:py-12 bg-gradient-to-br from-[#FFF5F0] via-white to-[#FFFAF5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0E2D33] mb-2">What Our Travelers Say</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Hear from adventurers who have experienced our Indian journeys
              </p>
            </div>
            <Swiper
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
              }}
              className="!pb-10"
            >
              {testimonials.slice(0, 4).map((testimonial, idx) => (
                <SwiperSlide key={idx}>
                  <div
                    className="relative bg-white rounded-2xl shadow-md border border-[#FFF5F0] p-6 pt-20 flex flex-col items-center text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 animate-fadeIn"
                    style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'both' }}
                  >
                    {/* Large quote icon in background */}
                    <svg className="absolute top-8 left-8 w-14 h-14 text-[#0E2D33] opacity-10 z-0" fill="none" viewBox="0 0 48 48">
                      <text x="0" y="40" fontSize="48" fontWeight="bold" fontFamily="serif" fill="currentColor">“</text>
                    </svg>
                    {/* Avatar badge */}
                    <div className="flex justify-center absolute left-1/2 -translate-x-1/2 -top-10 z-20 w-full">
                      <div className="w-20 h-20 rounded-full bg-white border-4 border-[#0E2D33] flex items-center justify-center text-[#0E2D33] font-bold text-2xl shadow-lg">
                        {testimonial.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                      </div>
                    </div>
                    <div>
                      <div className="font-bold text-xl text-gray-900 mb-1">{testimonial.name}</div>
                      <div className="flex items-center justify-center text-sm text-gray-500 mb-1">
                        <svg className="h-4 w-4 text-[#0E2D33] mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2C6.13 2 3 5.13 3 9c0 5.25 7 11 7 11s7-5.75 7-11c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S8.62 6.5 10 6.5s2.5 1.12 2.5 2.5S11.38 11.5 10 11.5z"/></svg>
                        {testimonial.location}
                      </div>
                      <div className="flex items-center justify-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-5 h-5 text-[#0E2D33] fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                      <blockquote className="italic text-gray-700 text-base leading-relaxed border-l-4 border-[#0E2D33] pl-4 mt-2">
                        “{testimonial.text}”
                      </blockquote>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {/* Google Reviews Button */}
            <div className="flex justify-center mt-8">
              <a
                href="https://g.page/r/CTMtQluKu6rWEAE/review"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white border border-[#0E2D33] text-[#0E2D33] font-semibold px-5 py-2 rounded-lg shadow hover:bg-[#0E2D33] hover:text-white transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 48 48" className="w-6 h-6" fill="none">
                  <g>
                    <path fill="#4285F4" d="M24 9.5c3.54 0 6.7 1.22 9.19 3.23l6.87-6.87C36.68 2.13 30.7 0 24 0 14.82 0 6.73 5.13 2.69 12.56l8.06 6.26C12.5 13.5 17.77 9.5 24 9.5z"/>
                    <path fill="#34A853" d="M46.1 24.55c0-1.64-.15-3.22-.43-4.74H24v9.01h12.44c-.54 2.9-2.18 5.36-4.66 7.01l7.19 5.6C43.98 37.13 46.1 31.36 46.1 24.55z"/>
                    <path fill="#FBBC05" d="M10.75 28.81A14.5 14.5 0 019.5 24c0-1.68.29-3.3.8-4.81l-8.06-6.26A23.93 23.93 0 000 24c0 3.77.9 7.34 2.49 10.47l8.26-6.66z"/>
                    <path fill="#EA4335" d="M24 48c6.48 0 11.92-2.15 15.89-5.85l-7.19-5.6c-2.01 1.35-4.59 2.15-8.7 2.15-6.23 0-11.5-4-13.25-9.32l-8.26 6.66C6.73 42.87 14.82 48 24 48z"/>
                    <path fill="none" d="M0 0h48v48H0z"/>
                  </g>
                </svg>
                Leave a Google Review
              </a>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-8 md:py-12 bg-gradient-to-r from-[#0E2D33] to-[#FF8744]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Experience the Magic of India?</h2>
            <p className="text-lg text-white mb-6 max-w-3xl mx-auto">
              Let us help you plan your perfect journey through incredible India's spiritual sites, breathtaking
              landscapes, and vibrant culture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#0E2D33] px-6 py-3 rounded-md text-lg font-medium transition-all duration-300 hover:bg-[#FFF5F0] hover:shadow-lg">
                Plan Your Char Dham Yatra
              </button>
              <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-md text-lg font-medium transition-all duration-300 hover:bg-white/10 hover:shadow-lg">
                Explore All Journeys
              </button>
            </div>
          </div>
        </section>
      </div>
     
    </>
  )
}
