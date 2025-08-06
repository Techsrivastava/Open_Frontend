import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { Helmet } from 'react-helmet-async';
import SEO from "../../components/SEO/SEO";
import { generatePackagesPageSEO } from "../../utils/seoUtils";
import Price from "../../Price";

const Packages = () => {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const seoData = generatePackagesPageSEO();

  const cleanPrice = (price) => {
    if (typeof price === 'string') {
      return Number(price.replace(/,/g, '')) || 0;
    }
    return Number(price) || 0;
  };

  const formatPrice = (price) => {
    const cleanedPrice = cleanPrice(price);
    return cleanedPrice.toLocaleString('en-IN');
  };

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://openbacken-production.up.railway.app/api/packages', {
          params: { _t: Date.now() }
        });

        if (response.data && response.data.success && Array.isArray(response.data.data)) {
          const validPackages = response.data.data
            .filter(pkg => pkg && typeof pkg === 'object' && pkg._id && pkg.name && pkg.slug)
            .map(pkg => ({
              ...pkg,
              originalPrice: cleanPrice(pkg.originalPrice),
              offerPrice: cleanPrice(pkg.offerPrice),
              advancePayment: cleanPrice(pkg.advancePayment)
            }));
          setPackages(validPackages);
        } else {
          throw new Error('Invalid response format');
        }
      } catch (err) {
        console.error('Error fetching packages:', err);
        setError(err.message || 'Failed to load packages');
        toast.error('Failed to load packages. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  const handlePackageClick = (packageSlug) => {
    if (!packageSlug) {
      toast.error('Invalid package link');
      return;
    }
    navigate(`/packages/${packageSlug}`);
  };

  return (
    <>
      <SEO {...seoData} />
      {/* Helmet SEO Tags */}
      <Helmet>
        <title>Tour Packages | Open Door Expeditions</title>
        <meta name="description" content="Explore our best curated tour packages with exciting offers across India. From Himalayas to beaches, Open Door Expeditions has it all." />
        <meta name="keywords" content="Open Door Expeditions packages, travel deals, tours, holidays, char dham, adventure packages" />
        <link rel="canonical" href="https://www.trippyindia.com/packages" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Tour Packages | Open Door Expeditions" />
        <meta property="og:description" content="Explore curated travel experiences and packages across India with exciting discounts." />
        <meta property="og:url" content="https://www.trippyindia.com/packages" />
        <meta property="og:image" content="https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/vhcjb2h9p7djnaejfnmq.png" />

        {/* Twitter Meta */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tour Packages | Open Door Expeditions" />
        <meta name="twitter:description" content="Explore curated travel experiences and packages across India with exciting discounts." />
        <meta name="twitter:image" content="https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/vhcjb2h9p7djnaejfnmq.png" />
      </Helmet>

      {loading ? (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0E2D33]"></div>
        </div>
      ) : error ? (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
          <div className="text-red-500 text-xl mb-4">{error}</div>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-[#0E2D33] text-white rounded-md hover:bg-[#FF8744] transition"
          >
            Try Again
          </button>
        </div>
      ) : !packages.length ? (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
          <div className="text-gray-500 text-xl mb-4">No packages available at the moment</div>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-[#0E2D33] text-white rounded-md hover:bg-[#FF8744] transition"
          >
            Refresh
          </button>
        </div>
      ) : (
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Our Packages</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages
              .filter(pkg => pkg.offerPrice > 0)
              .map((pkg) => {
                const showDiscount = pkg.originalPrice > pkg.offerPrice;
                const discountPercentage = showDiscount 
                  ? Math.round(((pkg.originalPrice - pkg.offerPrice) / pkg.originalPrice) * 100)
                  : 0;

                return (
                  <div 
                    key={pkg._id}
                    onClick={() => handlePackageClick(pkg.slug)}
                    className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="relative h-48">
                      <img
                        src={pkg.images?.cardImage || pkg.images?.gallery?.[0] || 'https://via.placeholder.com/400x300'}
                        alt={pkg.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/400x300';
                        }}
                      />
                      {showDiscount && (
                        <div className="absolute top-4 left-4 bg-[#0E2D33] text-white px-3 py-1 rounded-full text-sm font-bold">
                          {discountPercentage}% OFF
                        </div>
                      )}
                    </div>

                    <div className="p-4">
                      <h2 className="text-xl font-semibold mb-2">{pkg.name}</h2>
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {pkg.description && typeof pkg.description === 'string' && pkg.description.trim() !== '' 
                          ? pkg.description 
                          : 'No description available'}
                      </p>

                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-2xl font-bold text-[#0E2D33]">
                            <Price amountINR={pkg.offerPrice} />
                          </p>
                          {showDiscount && (
                            <p className="text-gray-500 line-through">
                              <Price amountINR={pkg.originalPrice} />
                            </p>
                          )}
                        </div>

                        <button className="px-4 py-2 bg-[#0E2D33] text-white rounded-md hover:bg-[#FF8744] transition">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </>
  );
};

export default Packages;