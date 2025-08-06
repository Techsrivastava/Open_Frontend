export const generateTourPackageData = (packageData) => ({
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "name": packageData.title,
  "description": packageData.description,
  "image": packageData.image,
  "url": `https://trippyindia.com/packages/${packageData.slug}`,
  "offers": {
    "@type": "Offer",
    "price": packageData.price,
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock"
  },
  "itinerary": {
    "@type": "ItemList",
    "itemListElement": packageData.itinerary?.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "TouristAttraction",
        "name": item.title,
        "description": item.description
      }
    }))
  },
  "location": {
    "@type": "Place",
    "name": packageData.location,
    "address": {
      "@type": "PostalAddress",
      "addressRegion": packageData.state,
      "addressCountry": "IN"
    }
  },
  "provider": {
    "@type": "TravelAgency",
    "name": "Open Door Expeditions",
    "url": "https://trippyindia.com"
  }
});

export const generateBlogPostData = (postData) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": postData.title,
  "description": postData.description,
  "image": postData.image,
  "datePublished": postData.publishedDate,
  "dateModified": postData.updatedDate,
  "author": {
    "@type": "Organization",
    "name": "Open Door Expeditions",
    "url": "https://trippyindia.com"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Open Door Expeditions",
    "logo": {
      "@type": "ImageObject",
      "url": "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/vhcjb2h9p7djnaejfnmq.png"
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": `https://trippyindia.com/blog/${postData.slug}`
  }
});

export const generateBreadcrumbData = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

export const generateFAQData = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
}); 