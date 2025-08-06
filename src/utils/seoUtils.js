import { generateTourPackageData, generateBlogPostData, generateBreadcrumbData, generateFAQData } from './structuredData';

export const generateHomePageSEO = () => ({
  title: "Open Door Expeditions - Best Adventure & Spiritual Tours in Uttarakhand & Himachal",
  description: "Discover the best adventure tours, treks, and spiritual journeys in Uttarakhand and Himachal Pradesh. Book your Char Dham Yatra, Valley of Flowers trek, and more with Open Door Expeditions.",
  keywords: "Uttarakhand tours, Himachal tours, Char Dham Yatra, Valley of Flowers trek, Kedarnath tour, adventure tours India, spiritual tours, trekking packages",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      "name": "Open Door Expeditions",
      "url": "https://trippyindia.com",
      "logo": "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/vhcjb2h9p7djnaejfnmq.png",
      "description": "Best Adventure & Spiritual Tours in Uttarakhand & Himachal",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-XXXXXXXXXX",
        "contactType": "customer service"
      }
    }
  ]
});

export const generatePackagesPageSEO = () => ({
  title: "Tour Packages - Adventure & Spiritual Tours | Open Door Expeditions",
  description: "Explore our curated collection of adventure tours, spiritual journeys, and trekking packages across Uttarakhand and Himachal Pradesh. Find the perfect tour package for your next adventure.",
  keywords: "tour packages, adventure tours, spiritual tours, trekking packages, Uttarakhand tours, Himachal tours, Char Dham Yatra, Valley of Flowers trek, Kedarnath tour",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/packages",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": []
    }
  ]
});

export const generateDestinationPageSEO = (destination) => ({
  title: `${destination.name} - Travel Guide & Tour Packages | Open Door Expeditions`,
  description: `Discover ${destination.name} with our comprehensive travel guide. Find the best time to visit, things to do, and book your ${destination.name} tour package. Experience the beauty of ${destination.name} with Open Door Expeditions.`,
  keywords: `${destination.name}, ${destination.name} tour, ${destination.name} travel guide, ${destination.name} packages, ${destination.name} tourism, ${destination.name} trek, ${destination.name} adventure`,
  ogType: "website",
  canonicalUrl: `https://trippyindia.com/destination/${destination.slug}`,
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      "name": destination.name,
      "description": destination.description,
      "image": destination.image,
      "address": {
        "@type": "PostalAddress",
        "addressRegion": destination.state,
        "addressCountry": "IN"
      }
    }
  ]
});

export const generateBlogPageSEO = (post) => ({
  title: `${post.title} - Travel Blog | Open Door Expeditions`,
  description: post.description || `Read our detailed travel guide about ${post.title}. Get insider tips, best time to visit, and everything you need to know about ${post.location}.`,
  keywords: `${post.title}, ${post.tags?.join(', ')}, travel blog, travel tips, ${post.location} travel guide, Uttarakhand travel, Himachal travel, adventure travel`,
  ogType: "article",
  canonicalUrl: `https://trippyindia.com/blog/${post.slug}`,
  structuredData: generateBlogPostData(post)
});

export const generateAboutPageSEO = () => ({
  title: "About Us - Open Door Expeditions | Your Trusted Travel Partner",
  description: "Learn about Open Door Expeditions's mission to provide unforgettable adventure and spiritual experiences in Uttarakhand and Himachal Pradesh. Discover our story, values, and commitment to sustainable tourism.",
  keywords: "about Open Door Expeditions, travel company, adventure tours, spiritual tours, Uttarakhand tours, Himachal tours, sustainable tourism, travel agency India",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/about",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About Open Door Expeditions",
      "description": "Learn about Open Door Expeditions's mission to provide unforgettable adventure and spiritual experiences.",
      "publisher": {
        "@type": "Organization",
        "name": "Open Door Expeditions",
        "logo": {
          "@type": "ImageObject",
          "url": "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/vhcjb2h9p7djnaejfnmq.png"
        }
      }
    }
  ]
});

export const generateContactPageSEO = () => ({
  title: "Contact Us - Open Door Expeditions | Get in Touch",
  description: "Get in touch with Open Door Expeditions for booking inquiries, custom tour packages, and travel assistance. Our travel experts are here to help you plan your perfect adventure.",
  keywords: "contact Open Door Expeditions, travel inquiries, tour booking, custom packages, travel assistance, Uttarakhand tours contact, Himachal tours contact",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/contact",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact Open Door Expeditions",
      "description": "Get in touch with Open Door Expeditions for booking inquiries and travel assistance.",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-XXXXXXXXXX",
        "contactType": "customer service",
        "availableLanguage": ["English", "Hindi"]
      }
    }
  ]
});

export const generatePackageDetailSEO = (packageData) => ({
  title: `${packageData.name} - Tour Package | Open Door Expeditions`,
  description: packageData.shortDescription || `Experience the best ${packageData.name} tour package with Open Door Expeditions. Book now for an unforgettable journey through ${packageData.location}.`,
  keywords: `${packageData.name}, ${packageData.name} tour, ${packageData.name} package, ${packageData.category}, ${packageData.location}, tour package, travel package, adventure tour, spiritual tour`,
  ogType: "product",
  canonicalUrl: `https://trippyindia.com/packages/${packageData.slug}`,
  ogImage: packageData.images?.cardImage || packageData.images?.gallery?.[0] || 'https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/vhcjb2h9p7djnaejfnmq.png',
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      "name": packageData.name,
      "description": packageData.description,
      "image": packageData.images?.gallery || [],
      "url": `https://trippyindia.com/packages/${packageData.slug}`,
      "address": {
        "@type": "PostalAddress",
        "addressRegion": packageData.location,
        "addressCountry": "IN"
      },
      "offers": {
        "@type": "Offer",
        "price": packageData.offerPrice || packageData.originalPrice,
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "validFrom": new Date().toISOString().split('T')[0]
      },
      "touristType": packageData.category,
      "duration": packageData.duration,
      "maximumAttendeeCapacity": packageData.maxCapacity || 20,
      "publicAccess": true,
      "amenityFeature": packageData.inclusions?.map(inclusion => ({
        "@type": "LocationFeatureSpecification",
        "name": inclusion
      })) || []
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://trippyindia.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Packages",
          "item": "https://trippyindia.com/packages"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": packageData.name,
          "item": `https://trippyindia.com/packages/${packageData.slug}`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": `What is included in the ${packageData.name} package?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": packageData.inclusions?.join(", ") || "Please contact us for detailed information about inclusions."
          }
        },
        {
          "@type": "Question",
          "name": `What is the duration of the ${packageData.name} package?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": packageData.duration || "Please contact us for detailed information about duration."
          }
        },
        {
          "@type": "Question",
          "name": `What is the price of the ${packageData.name} package?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `The package price is ₹${packageData.offerPrice || packageData.originalPrice} per person.`
          }
        }
      ]
    }
  ]
});

export const generateTermsPageSEO = () => ({
  title: "Terms & Conditions - Open Door Expeditions",
  description: "Read Open Door Expeditions's terms and conditions for tour bookings, cancellations, and travel policies. Understand our booking terms, refund policies, and travel guidelines.",
  keywords: "terms and conditions, booking terms, cancellation policy, travel terms, tour booking terms, Open Door Expeditions terms",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/terms",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Terms & Conditions - Open Door Expeditions",
      "description": "Terms and conditions for tour bookings and travel policies",
      "publisher": {
        "@type": "Organization",
        "name": "Open Door Expeditions",
        "logo": {
          "@type": "ImageObject",
          "url": "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/vhcjb2h9p7djnaejfnmq.png"
        }
      }
    }
  ]
});

export const generatePrivacyPolicyPageSEO = () => ({
  title: "Privacy Policy - Open Door Expeditions",
  description: "Learn about how Open Door Expeditions protects your privacy and handles your personal information. Read our comprehensive privacy policy for tour bookings and website usage.",
  keywords: "privacy policy, data protection, personal information, privacy terms, Open Door Expeditions privacy, tour booking privacy",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/privacy-policy",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Privacy Policy - Open Door Expeditions",
      "description": "Privacy policy for personal information handling and data protection",
      "publisher": {
        "@type": "Organization",
        "name": "Open Door Expeditions",
        "logo": {
          "@type": "ImageObject",
          "url": "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/vhcjb2h9p7djnaejfnmq.png"
        }
      }
    }
  ]
});

export const generateFAQPageSEO = () => ({
  title: "Frequently Asked Questions - Open Door Expeditions",
  description: "Find answers to common questions about Open Door Expeditions's tour packages, booking process, cancellation policies, and travel guidelines. Get all your travel queries answered.",
  keywords: "FAQ, frequently asked questions, tour booking FAQ, travel questions, tour package FAQ, Open Door Expeditions FAQ",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/faq",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How do I book a tour package?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can book a tour package through our website, by calling our customer service, or by visiting our office. We offer multiple payment options for your convenience."
          }
        },
        {
          "@type": "Question",
          "name": "What is your cancellation policy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our cancellation policy varies based on the tour package and timing. Please refer to the specific package details or contact our customer service for more information."
          }
        },
        {
          "@type": "Question",
          "name": "Do you provide transportation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we provide transportation for all our tour packages. The type of vehicle depends on the package and group size."
          }
        }
      ]
    }
  ]
});

export const generateKedarnathPageSEO = () => ({
  title: "Kedarnath Temple - Travel Guide & Tour Packages | Open Door Expeditions",
  description: "Plan your Kedarnath Temple visit with our comprehensive travel guide. Find the best time to visit, how to reach, accommodation options, and book your Kedarnath tour package.",
  keywords: "Kedarnath Temple, Kedarnath tour, Kedarnath travel guide, Kedarnath packages, Kedarnath trek, Kedarnath yatra, Char Dham Yatra",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/destinations/kedarnath",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      "name": "Kedarnath Temple",
      "description": "One of the holiest Hindu temples dedicated to Lord Shiva, located in the Garhwal Himalayan range",
      "image": "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/kedarnath-temple.jpg",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Uttarakhand",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "30.7352",
        "longitude": "79.0669"
      },
      "publicAccess": true,
      "touristType": "Spiritual Tourism"
    }
  ]
});

export const generateBadrinathPageSEO = () => ({
  title: "Badrinath Temple - Travel Guide & Tour Packages | Open Door Expeditions",
  description: "Discover Badrinath Temple with our detailed travel guide. Learn about the best time to visit, how to reach, accommodation options, and book your Badrinath tour package.",
  keywords: "Badrinath Temple, Badrinath tour, Badrinath travel guide, Badrinath packages, Badrinath yatra, Char Dham Yatra, Uttarakhand temples",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/destinations/badrinath",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      "name": "Badrinath Temple",
      "description": "Ancient Hindu temple dedicated to Lord Vishnu, located in the Garhwal Himalayan range",
      "image": "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/badrinath-temple.jpg",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Uttarakhand",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "30.7448",
        "longitude": "79.4937"
      },
      "publicAccess": true,
      "touristType": "Spiritual Tourism"
    }
  ]
});

export const generateAdventurePageSEO = () => ({
  title: "Adventure Tours & Treks in Uttarakhand & Himachal | Open Door Expeditions",
  description: "Experience thrilling adventure tours and treks in Uttarakhand and Himachal Pradesh. From Valley of Flowers trek to Roopkund trek, find your perfect adventure with Open Door Expeditions.",
  keywords: "adventure tours, trekking packages, Uttarakhand treks, Himachal treks, Valley of Flowers trek, Roopkund trek, adventure travel India",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/adventure",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Adventure Tours & Treks",
      "description": "Collection of adventure tours and trekking packages in Uttarakhand and Himachal Pradesh",
      "itemListElement": []
    }
  ]
});

export const generateWorkWithUsPageSEO = () => ({
  title: "Work With Us - Join Open Door Expeditions Team | Career Opportunities",
  description: "Join Open Door Expeditions's dynamic team. Explore exciting career opportunities in travel and tourism. We're looking for passionate individuals to help create unforgettable travel experiences.",
  keywords: "career opportunities, travel jobs, tourism jobs, work with Open Door Expeditions, travel company jobs, tour guide jobs, travel agent jobs",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/work-with-us",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "JobPosting",
      "title": "Travel & Tourism Jobs at Open Door Expeditions",
      "description": "Join our team of travel enthusiasts and help create unforgettable experiences",
      "hiringOrganization": {
        "@type": "Organization",
        "name": "Open Door Expeditions",
        "logo": "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/vhcjb2h9p7djnaejfnmq.png"
      }
    }
  ]
});

export const generateTravelCouponPageSEO = () => ({
  title: "Travel Coupons & Deals | Open Door Expeditions Discounts",
  description: "Get exclusive travel deals and discounts on tour packages. Use Open Door Expeditions coupons to save on your next adventure or spiritual journey in Uttarakhand and Himachal.",
  keywords: "travel coupons, tour discounts, travel deals, package discounts, Open Door Expeditions coupons, travel offers, tour package deals",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/travel-coupon",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "Offer",
      "name": "Open Door Expeditions Travel Deals",
      "description": "Exclusive travel deals and discounts on tour packages",
      "offeredBy": {
        "@type": "Organization",
        "name": "Open Door Expeditions"
      }
    }
  ]
});

export const generateCorporateTrippySpacePageSEO = () => ({
  title: "Corporate Trips & Team Building | Open Door Expeditions",
  description: "Plan your corporate retreat or team building event with Open Door Expeditions. Customized corporate tours, team building activities, and group adventures in Uttarakhand and Himachal.",
  keywords: "corporate trips, team building, corporate retreats, group tours, company outings, corporate travel, team building activities",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/corporate-trippy-space",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Corporate Trips & Team Building",
      "description": "Customized corporate tours and team building activities",
      "provider": {
        "@type": "Organization",
        "name": "Open Door Expeditions"
      }
    }
  ]
});

export const generateTrippyGirlsOnlyTripsPageSEO = () => ({
  title: "Girls Only Trips & Tours | Open Door Expeditions",
  description: "Join our exclusive girls-only tours and adventures. Safe, fun, and empowering travel experiences designed specifically for women travelers in Uttarakhand and Himachal.",
  keywords: "girls only trips, women only tours, female travel groups, women adventure tours, safe travel for women, women trekking groups",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/trippy-girls-only-trips",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      "name": "Girls Only Trips",
      "description": "Exclusive travel experiences for women",
      "touristType": "Women Travelers",
      "publicAccess": true
    }
  ]
});

export const generateCharDhamPageSEO = () => ({
  title: "Char Dham Yatra Packages | Open Door Expeditions",
  description: "Plan your Char Dham Yatra with our comprehensive tour packages. Visit Kedarnath, Badrinath, Gangotri, and Yamunotri with expert guidance and comfortable travel arrangements.",
  keywords: "Char Dham Yatra, Kedarnath, Badrinath, Gangotri, Yamunotri, spiritual tour, pilgrimage tour, Uttarakhand temples",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/chardham",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      "name": "Char Dham Yatra",
      "description": "Sacred pilgrimage circuit in Uttarakhand",
      "touristType": "Spiritual Tourism",
      "publicAccess": true,
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "30.7352",
        "longitude": "79.0669"
      }
    }
  ]
});

export const generateTreksPageSEO = () => ({
  title: "Trekking Packages in Uttarakhand & Himachal | Open Door Expeditions",
  description: "Discover the best trekking packages in Uttarakhand and Himachal Pradesh. From beginner-friendly treks to challenging expeditions, find your perfect adventure with Open Door Expeditions.",
  keywords: "trekking packages, Uttarakhand treks, Himachal treks, Valley of Flowers trek, Roopkund trek, trekking tours, adventure treks",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/treks",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Trekking Packages",
      "description": "Collection of trekking packages in Uttarakhand and Himachal Pradesh",
      "itemListElement": []
    }
  ]
});

export const generateSpiritualPageSEO = () => ({
  title: "Spiritual Tours & Pilgrimage Packages | Open Door Expeditions",
  description: "Experience divine spiritual tours and pilgrimage packages. Visit sacred temples, ashrams, and spiritual destinations in Uttarakhand and Himachal Pradesh with Open Door Expeditions.",
  keywords: "spiritual tours, pilgrimage packages, temple tours, Char Dham Yatra, spiritual journey, religious tours, Uttarakhand temples",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/spiritual",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Spiritual Tours",
      "description": "Collection of spiritual and pilgrimage tour packages",
      "itemListElement": []
    }
  ]
});

export const generateBackpackingPageSEO = () => ({
  title: "Backpacking Tours in Uttarakhand & Himachal | Open Door Expeditions",
  description: "Explore Uttarakhand and Himachal Pradesh with our budget-friendly backpacking tours. Experience authentic local culture, adventure, and natural beauty with Open Door Expeditions.",
  keywords: "backpacking tours, budget travel, Uttarakhand backpacking, Himachal backpacking, budget tours, backpacking India, adventure backpacking",
  ogType: "website",
  canonicalUrl: "https://trippyindia.com/backpacking",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Backpacking Tours",
      "description": "Collection of budget-friendly backpacking tours",
      "itemListElement": []
    }
  ]
}); 