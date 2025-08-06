"use client"

const RecognitionsSection = () => {
  const logos = [
    {
      src: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1741699809/Trippy/w9x1z2iy2sncxhmc2ofa.jpg",
      alt: "Trippy Logo 1",
    },
    {
      src: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1741699811/Trippy/aggs4evzaiucbad1huny.png",
      alt: "Trippy Logo 2",
    },
    {
      src: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1741700054/Trippy/eaaunylnlqkocfvlotrb.png",
      alt: "Trippy Logo 3",
    },
    {
      src: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1741699809/Trippy/w9x1z2iy2sncxhmc2ofa.jpg",
      alt: "Trippy Logo 4",
    },
    {
      src: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1741699811/Trippy/aggs4evzaiucbad1huny.png",
      alt: "Trippy Logo 5",
    },
    {
      src: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1741700054/Trippy/eaaunylnlqkocfvlotrb.png",
      alt: "Trippy Logo 6",
    },
  ]

  return (
    <section className="relative py-20 bg-gradient-to-br from-orange-50 via-white to-amber-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-orange-200/30 to-amber-200/30 rounded-full -z-10"></div>

      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            Awards & Recognition
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Recognized by{" "}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Government & Travel Authorities
            </span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-lg text-gray-700 leading-relaxed">
                <span className="font-semibold text-gray-900">Open Door Expeditions</span>, powered by{" "}
                <span className="font-semibold text-gray-900">Scenic Gateways Adventure Pvt. Ltd.</span>, is dedicated
                to creating meaningful, responsible, and unforgettable travel experiences.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                Our mission is rooted in offering authentic journeys that connect travelers to the cultural and natural
                richness of India—especially the Himalayas.
              </p>
            </div>

            

           
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white/95 p-8 rounded-3xl border border-gray-200/50 shadow-xl">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl mx-auto flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Certified Excellence</h3>
                <p className="text-gray-600">Recognized for outstanding service and sustainable tourism practices</p>
              </div>
            </div>
          </div>
        </div>

        {/* Logos Marquee */}
        <div className="relative">
          <h3 className="text-center text-2xl font-semibold text-gray-900 mb-8">Trusted & Certified By</h3>

          <div className="relative overflow-hidden rounded-md bg-white/60 border border-orange-800 p-8">
            <div className="flex overflow-hidden">
              <div className="flex animate-marquee space-x-12 whitespace-nowrap">
                {logos
                  .concat(logos)
                  .concat(logos)
                  .map((logo, idx) => (
                    <div
                      key={idx}
                      className="flex-shrink-0 h-20 w-40 flex items-center justify-center bg-white rounded-md shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
                    >
                      <img
                        src={logo.src || "/placeholder.svg"}
                        alt={logo.alt}
                        className="h-16 object-contain transition-transform duration-300 hover:scale-105"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = "/placeholder.svg?height=80&width=160&text=Award+Logo"
                        }}
                      />
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        
        .bg-grid-slate-100 {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(251 146 60 / 0.05)'%3e%3cpath d='m0 .5h32m-32 32v-32m32 0v32'/%3e%3c/svg%3e");
        }
      `}</style>
    </section>
  )
}

export default RecognitionsSection
