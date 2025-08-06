"use client"
import { useState } from "react"
import { Helmet } from "react-helmet-async"
import { 
  Users, 
  MapPin, 
  Clock, 
  DollarSign, 
  Heart, 
  Star,
  ArrowRight,
  Send,
  Briefcase,
  Globe,
  Award,
  Coffee,
  Zap,
  Shield,
  Camera,
  Mountain,
  Compass,
  X
} from "lucide-react"

const WorkWithUs = () => {
  const [activeTab, setActiveTab] = useState("openings")
  const [selectedJob, setSelectedJob] = useState(null)

  const jobOpenings = [
    {
      id: 1,
      title: "Senior Trek Guide",
      location: "Uttarakhand, Himachal Pradesh",
      type: "Full-time",
      experience: "3-5 years",
      salary: "₹25,000 - ₹40,000",
      description: "Lead treks and expeditions, ensure safety, and provide exceptional customer experience.",
      requirements: [
        "Certified mountaineering course",
        "First aid certification",
        "Excellent communication skills",
        "Physical fitness",
        "Knowledge of local culture and geography"
      ],
      responsibilities: [
        "Lead trekking groups safely",
        "Provide information about local culture",
        "Ensure safety protocols",
        "Handle emergency situations",
        "Maintain equipment"
      ]
    },
    {
      id: 2,
      title: "Content Writer",
      location: "Remote / Delhi",
      type: "Full-time",
      experience: "2-4 years",
      salary: "₹30,000 - ₹50,000",
      description: "Create engaging travel content, blog posts, and marketing materials.",
      requirements: [
        "Bachelor's degree in English/Journalism",
        "Experience in travel writing",
        "SEO knowledge",
        "Creative thinking",
        "Photography skills preferred"
      ],
      responsibilities: [
        "Write blog posts and articles",
        "Create social media content",
        "Develop marketing copy",
        "Research travel destinations",
        "Collaborate with design team"
      ]
    },
    {
      id: 3,
      title: "Customer Service Executive",
      location: "Delhi",
      type: "Full-time",
      experience: "1-3 years",
      salary: "₹20,000 - ₹35,000",
      description: "Handle customer inquiries, bookings, and provide excellent support.",
      requirements: [
        "Graduate degree",
        "Excellent communication skills",
        "Customer service experience",
        "Knowledge of travel industry",
        "Problem-solving abilities"
      ],
      responsibilities: [
        "Handle customer inquiries",
        "Process bookings",
        "Resolve complaints",
        "Provide travel information",
        "Maintain customer database"
      ]
    },
    {
      id: 4,
      title: "Photographer/Videographer",
      location: "Uttarakhand, Himachal Pradesh",
      type: "Contract",
      experience: "2-5 years",
      salary: "₹35,000 - ₹60,000",
      description: "Capture stunning visuals of our treks and destinations.",
      requirements: [
        "Professional photography experience",
        "Video editing skills",
        "Travel photography portfolio",
        "Equipment knowledge",
        "Physical fitness for trekking"
      ],
      responsibilities: [
        "Capture trek photos and videos",
        "Edit and process content",
        "Create marketing visuals",
        "Document expeditions",
        "Maintain equipment"
      ]
    }
  ]

  const benefits = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Travel Opportunities",
      description: "Explore the Himalayas while working"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Growth & Learning",
      description: "Continuous training and skill development"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Health Benefits",
      description: "Comprehensive health insurance coverage"
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Flexible Work",
      description: "Work-life balance and flexible schedules"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Innovation Culture",
      description: "Encourage new ideas and creativity"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Safety First",
      description: "Top priority for all team members"
    }
  ]

  const values = [
    {
      icon: <Mountain className="w-8 h-8" />,
      title: "Adventure Spirit",
      description: "We embrace challenges and push boundaries"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Collaboration",
      description: "Success comes from working together"
    },
    {
      icon: <Compass className="w-8 h-8" />,
      title: "Sustainability",
      description: "Protecting nature is our responsibility"
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Excellence",
      description: "We strive for the best in everything"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Helmet>
        <title>Work With Us - Open Door Expeditions | Join Our Team</title>
        <meta name="description" content="Join our passionate team of adventure enthusiasts. Explore career opportunities in trekking, content creation, customer service, and photography." />
      </Helmet>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full mb-6">
              <Users className="w-5 h-5 text-white mr-2" />
              <span className="text-white font-medium">Join Our Team</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Work With Us
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
              Join our passionate team of adventure enthusiasts and help create unforgettable experiences in the Himalayas
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>Multiple Locations</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>Flexible Hours</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                <span>Competitive Pay</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We believe in creating a workplace that reflects the adventurous spirit of our expeditions
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-[#0E2D33] to-[#FF8744] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <div className="text-white">
                  {value.icon}
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Work With Us</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer more than just a job - we offer an adventure and a chance to make a difference
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="w-12 h-12 bg-[#0E2D33] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white">
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Job Openings Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Open Positions</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our current job openings and find the perfect role for your skills and passion
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {jobOpenings.map((job) => (
            <div key={job.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {job.type}
                    </div>
                  </div>
                </div>
                <span className="px-3 py-1 bg-[#0E2D33]/10 text-[#0E2D33] text-sm font-medium rounded-full">
                  {job.experience}
                </span>
              </div>
              
              <p className="text-gray-600 mb-4">{job.description}</p>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <DollarSign className="w-4 h-4" />
                  {job.salary}
                </div>
                <button
                  onClick={() => setSelectedJob(job)}
                  className="flex items-center gap-2 text-[#0E2D33] font-medium hover:text-[#FF8744] transition-colors"
                >
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Openings Message */}
        {jobOpenings.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Open Positions</h3>
            <p className="text-gray-500 mb-6">We don't have any open positions at the moment, but we're always looking for talented individuals.</p>
            <button className="px-6 py-3 bg-[#0E2D33] text-white rounded-lg hover:bg-[#0E2D33]/90 transition-colors">
              Send Resume
            </button>
          </div>
        )}
      </div>

      {/* Application Form */}
      <div className="bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Join Us?</h2>
            <p className="text-xl text-white/80">
              Send us your resume and let's start an adventure together
            </p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Position of Interest</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent">
                    <option value="">Select a position</option>
                    <option value="trek-guide">Trek Guide</option>
                    <option value="content-writer">Content Writer</option>
                    <option value="customer-service">Customer Service</option>
                    <option value="photographer">Photographer</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cover Letter</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent"
                  placeholder="Tell us why you'd like to join our team..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Resume/CV</label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-[#0E2D33] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#0E2D33]/90 transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Job Details Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{selectedJob.title}</h2>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{selectedJob.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{selectedJob.type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{selectedJob.experience}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{selectedJob.salary}</span>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Job Description</h3>
                  <p className="text-gray-600">{selectedJob.description}</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Requirements</h3>
                  <ul className="space-y-2">
                    {selectedJob.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#0E2D33] rounded-full mt-2 flex-shrink-0" />
                        <span className="text-gray-600">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Responsibilities</h3>
                  <ul className="space-y-2">
                    {selectedJob.responsibilities.map((resp, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#FF8744] rounded-full mt-2 flex-shrink-0" />
                        <span className="text-gray-600">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setSelectedJob(null)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                <button className="flex-1 px-6 py-3 bg-[#0E2D33] text-white rounded-lg hover:bg-[#0E2D33]/90 transition-colors">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WorkWithUs 