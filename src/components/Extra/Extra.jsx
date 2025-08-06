"use client"
import { Link } from "react-router-dom"
import { Mountain, Users, MapPin, Award, Star, TrendingUp, Shield, Clock, Heart, CheckCircle } from "lucide-react"

// Custom Button Component
const Button = ({ children, className = "", variant = "default", size = "default", ...props }) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2"

  const variants = {
    default:
      "bg-gradient-to-r from-[#E2D333] to-yellow-400 hover:from-[#d6c930] hover:to-yellow-500 text-white shadow-md hover:shadow-lg focus:ring-yellow-300",
    outline: "border-2 border-yellow-200 text-yellow-700 hover:bg-yellow-50 bg-transparent focus:ring-yellow-500",
  }

  const sizes = {
    default: "px-4 py-2 text-sm",
    lg: "px-8 py-3 text-base",
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  )
}

const  Extra = () => {
  const stats = [
    {
      icon: Mountain,
      number: "200+",
      label: "Expeditions",
      color: "from-yellow-500 to-yellow-400",
    },
    {
      icon: Users,
      number: "80+",
      label: "Adventurers",
      color: "from-yellow-600 to-yellow-400",
    },
    {
      icon: MapPin,
      number: "25+",
      label: "Destinations",
      color: "from-yellow-700 to-yellow-400",
    },
    {
      icon: Award,
      number: "98%",
      label: "Success Rate",
      color: "from-yellow-800 to-yellow-500",
    },
  ]

  const features = [
    {
      icon: Shield,
      title: "Safety First",
      description: "Certified guides and comprehensive safety protocols",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock assistance during your journey",
    },
    {
      icon: Heart,
      title: "Local Impact",
      description: "Supporting local communities and sustainable tourism",
    },
  ]

  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white to-yellow-50/30" />
      <div className="relative container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative animate-fade-in-left">
            <div className="relative group max-w-md mx-auto lg:mx-0">
              <div className="absolute -inset-2 bg-gradient-to-r from-[#E2D333]/10 to-yellow-200/10 rounded-2xl blur-lg" />
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl border border-white/50">
                <img
                  src="https://res.cloudinary.com/dwy4ywisc/image/upload/v1753262145/4400513_2356197_sbl7zw.jpg"
                  alt="Trekking in the Himalayas"
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur rounded-full px-3 py-1.5 shadow-md">
                <div className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-yellow-500 fill-current" />
                  <span className="text-xs font-semibold text-gray-800">4.9/5</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8 animate-fade-in-right">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-3 py-1.5 rounded-full text-sm font-medium">
                <TrendingUp className="w-3.5 h-3.5" />
                Trusted Leader
              </div>
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-yellow-600 bg-clip-text text-transparent leading-tight">
                Why Choose Open Door Expeditions?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Experience the Himalayas with India's most trusted expedition company. We combine decades of expertise
                with modern safety standards to deliver unforgettable adventures.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/70 backdrop-blur rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <feature.icon className="w-5 h-5 text-yellow-600 mb-2" />
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">{feature.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* <div className="grid grid-cols-4 gap-3">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-scale-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <stat.icon
                    className={`w-5 h-5 mx-auto mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                  />
                  <p className="text-xl font-bold text-gray-900">{stat.number}</p>
                  <p className="text-xs text-gray-600 font-medium">{stat.label}</p>
                </div>
              ))}
            </div> */}

            <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl p-5 border border-yellow-200">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                What Makes Us Different
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                  <span>Expert local guides with 10+ years experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                  <span>Small group sizes (max 12 people)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                  <span>Comprehensive travel insurance included</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                  <span>Eco-friendly and sustainable practices</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/about" className="flex-1">
                <Button size="lg" className="w-full">
                  Learn More About Us
                </Button>
              </Link>
              <Link to="/expeditions" className="flex-1">
                <Button variant="outline" size="lg" className="w-full">
                  View Expeditions
                </Button>
              </Link>
            </div>

            {/* <div className="flex items-center justify-between pt-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 border border-white"
                    />
                  ))}
                </div>
                <span>Join 7,000+ happy trekkers</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-green-600" />
                <span>Fully Licensed & Insured</span>
              </div>
            </div> */}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-left {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fade-in-right {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in-left { animation: fade-in-left 0.6s ease-out; }
        .animate-fade-in-right { animation: fade-in-right 0.6s ease-out 0.1s both; }
        .animate-fade-in-up { animation: fade-in-up 0.4s ease-out both; }
        .animate-scale-in { animation: scale-in 0.4s ease-out both; }
      `}</style>
    </section>
  )
}

export default Extra
