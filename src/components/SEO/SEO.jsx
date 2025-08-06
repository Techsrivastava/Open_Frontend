import { Helmet } from "react-helmet-async";
import PropTypes from "prop-types";

const SEO = ({
  title,
  description,
  keywords,
  ogType = "website",
  canonicalUrl,
  ogImage,
  structuredData,
  twitterCard = "summary_large_image",
  twitterHandle = "@trippyindia",
  twitterCreator = "@trippyindia",
  twitterSite = "@trippyindia",
  twitterTitle,
  twitterDescription,
  twitterImage,
  noindex = false,
  nofollow = false,
}) => {
  // Default values
  const defaultTitle = "Open Door Expeditions - Best Adventure & Spiritual Tours in Uttarakhand & Himachal";
  const defaultDescription = "Discover the best adventure tours, treks, and spiritual journeys in Uttarakhand and Himachal Pradesh. Book your Char Dham Yatra, Valley of Flowers trek, and more with Open Door Expeditions.";
  const defaultKeywords = "Uttarakhand tours, Himachal tours, Char Dham Yatra, Valley of Flowers trek, Kedarnath tour, adventure tours India, spiritual tours, trekking packages";
  const defaultImage = "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/vhcjb2h9p7djnaejfnmq.png";

  // Use provided values or defaults
  const seoTitle = title || defaultTitle;
  const seoDescription = description || defaultDescription;
  const seoKeywords = keywords || defaultKeywords;
  const seoImage = ogImage || defaultImage;
  const seoCanonicalUrl = canonicalUrl || "https://trippyindia.com";

  // Generate robots meta content
  const robotsContent = [];
  if (noindex) robotsContent.push("noindex");
  if (nofollow) robotsContent.push("nofollow");
  if (robotsContent.length === 0) robotsContent.push("index, follow");

  // Generate structured data for organization
  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://trippyindia.com/#organization",
    "name": "Open Door Expeditions",
    "url": "https://trippyindia.com",
    "logo": "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740217336/Trippy/mmbsqcsaumsyzwvszfrz.png",
    "description": seoDescription,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Dehradun",
      "addressRegion": "Uttarakhand",
      "postalCode": "248001",
      "streetAddress": "3rd Floor, Ananya Homes, Doon Divine, IT Park"
    },
    "founder": {
      "@type": "Person",
      "name": "Your Founder Name"
    },
    "sameAs": [
      "https://www.facebook.com/trippyindia",
      "https://www.instagram.com/trippyindia__",
      "https://twitter.com/trippyindia"
    ]
  };
  

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={seoKeywords} />
      <meta name="robots" content={robotsContent.join(", ")} />
      <link rel="canonical" href={seoCanonicalUrl} />

      {/* Open Graph Meta Tags */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:url" content={seoCanonicalUrl} />
      <meta property="og:site_name" content="Open Door Expeditions" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:site" content={twitterSite} />
      <meta name="twitter:creator" content={twitterCreator} />
      <meta name="twitter:title" content={twitterTitle || seoTitle} />
      <meta name="twitter:description" content={twitterDescription || seoDescription} />
      <meta name="twitter:image" content={twitterImage || seoImage} />

      {/* Additional Meta Tags */}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#0E2D33" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData || defaultStructuredData)}
      </script>
    </Helmet>
  );
};

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.string,
  ogType: PropTypes.string,
  canonicalUrl: PropTypes.string,
  ogImage: PropTypes.string,
  structuredData: PropTypes.object,
  twitterCard: PropTypes.string,
  twitterHandle: PropTypes.string,
  twitterCreator: PropTypes.string,
  twitterSite: PropTypes.string,
  twitterTitle: PropTypes.string,
  twitterDescription: PropTypes.string,
  twitterImage: PropTypes.string,
  noindex: PropTypes.bool,
  nofollow: PropTypes.bool,
};

export default SEO; 