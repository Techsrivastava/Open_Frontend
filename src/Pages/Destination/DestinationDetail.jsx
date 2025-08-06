"use client"

import { useState, useEffect, useMemo } from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { 
  FiFilter, 
  FiX, 
  FiMapPin, 
  FiClock, 
  FiStar, 
  FiUsers, 
  FiTrendingUp,
  FiHeart,
  FiShare2,
  FiArrowRight,
  FiChevronDown,
  FiChevronUp,
  FiSearch,
  FiGrid,
  FiList
} from 'react-icons/fi';
import { 
  Mountain, 
  Compass, 
  Camera, 
  Shield, 
  Calendar,
  MapPin,
  Clock,
  Star,
  Users,
  TrendingUp,
  Heart,
  Share2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Search,
  Grid,
  List,
  X
} from 'lucide-react';
import Price from "../../Price";
import CurrencySwitcher from "../../CurrencySwitcher";

const DestinationDetail = () => {
  const { state, city, slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [filters, setFilters] = useState({
    priceRange: [0, 100000],
    duration: 'all',
    category: 'all',
    rating: 'all'
  });
  const [expandedCategories, setExpandedCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Extract destination info from slug or location state
  const destinationName = useMemo(() => {
    if (location.state?.location) {
      return location.state.location;
    }
    if (city) {
      // City route - format properly
      const formattedState = state ? state.charAt(0).toUpperCase() + state.slice(1).toLowerCase() : '';
      const formattedCity = city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();
      return formattedState && formattedCity ? `${formattedCity}, ${formattedState}` : formattedCity || formattedState;
    }
    if (slug) {
      // Slug route
      return slug.split('-').map(word =>
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      ).join(' ');
    }
    return 'Destination';
  }, [slug, state, city, location.state]);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        console.log('Location state:', location.state);
        console.log('Slug:', slug);
        
        // If we have packages in location state, use those
        if (location.state?.packages && location.state.packages.length > 0) {
          console.log('Using packages from location state:', location.state.packages);
          setPackages(location.state.packages);
          setLoading(false);
          return;
        }

        // Otherwise fetch from API
        const response = await fetch('https://openbacken-production.up.railway.app/api/packages');
        const data = await response.json();
        
        if (data.success) {
          // Format the slug for comparison
          const formattedSlug = slug ? slug.replace(/-/g, ' ').toLowerCase() : '';
          const formattedState = state ? state.toLowerCase() : '';
          const formattedCity = city ? city.toLowerCase() : '';
          
          // Improved matching: allow hyphens, spaces, partials, ignore case
          const regionPackages = data.data.filter(pkg => {
            const pkgLocation = pkg.location?.toLowerCase() || '';
            const pkgState = pkg.state?.toLowerCase() || '';
            const pkgCity = pkg.city?.toLowerCase() || '';
            
            // For city routes (/destination/state/city)
            if (formattedCity && formattedState) {
              return (
                pkgState.includes(formattedState) && pkgCity.includes(formattedCity) ||
                pkgLocation.includes(formattedCity) && pkgState.includes(formattedState) ||
                pkgLocation.includes(`${formattedCity} ${formattedState}`) ||
                pkgLocation.includes(`${formattedState} ${formattedCity}`)
              );
            }
            
            // For slug routes (/destination/slug)
            if (formattedSlug) {
              return (
                pkgLocation.replace(/\s+/g, '-') === slug.toLowerCase() ||
                pkgLocation === formattedSlug ||
                pkgLocation.includes(formattedSlug) ||
                formattedSlug.includes(pkgLocation) ||
                pkgState.includes(formattedSlug) ||
                formattedSlug.includes(pkgState)
              );
            }
            
            return false;
          });
          setPackages(regionPackages);
        } else {
          console.error('API response was not successful:', data);
        }
      } catch (error) {
        console.error('Error fetching packages:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [slug, location.state, state, city]);

  // Filter and sort packages
  const filteredAndSortedPackages = useMemo(() => {
    let filtered = packages.filter(pkg => {
      const price = parseInt(pkg.offerPrice?.replace(/[^0-9]/g, '') || '0');
      const duration = pkg.duration?.toLowerCase() || '';
      const category = pkg.category?.name?.toLowerCase() || '';
      const name = pkg.name?.toLowerCase() || '';
      const searchLower = searchQuery.toLowerCase();
      
      return (
        price >= filters.priceRange[0] &&
        price <= filters.priceRange[1] &&
        (filters.duration === 'all' || duration.includes(filters.duration.toLowerCase())) &&
        (filters.category === 'all' || category === filters.category.toLowerCase()) &&
        (searchQuery === '' || name.includes(searchLower) || category.includes(searchLower))
      );
    });

    // Sort packages
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => {
          const priceA = parseInt(a.offerPrice?.replace(/[^0-9]/g, '') || '0');
          const priceB = parseInt(b.offerPrice?.replace(/[^0-9]/g, '') || '0');
          return priceA - priceB;
        });
        break;
      case 'price-high':
        filtered.sort((a, b) => {
          const priceA = parseInt(a.offerPrice?.replace(/[^0-9]/g, '') || '0');
          const priceB = parseInt(b.offerPrice?.replace(/[^0-9]/g, '') || '0');
          return priceB - priceA;
        });
        break;
      case 'duration':
        filtered.sort((a, b) => {
          const durationA = parseInt(a.duration?.match(/\d+/)?.[0] || '0');
          const durationB = parseInt(b.duration?.match(/\d+/)?.[0] || '0');
          return durationA - durationB;
        });
        break;
      case 'featured':
      default:
        filtered.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }

    return filtered;
  }, [packages, filters, sortBy, searchQuery]);

  const categories = useMemo(() => {
    const cats = [...new Set(packages.map(pkg => pkg.category?.name).filter(Boolean))];
    return cats.sort();
  }, [packages]);

  const durations = useMemo(() => {
    const durs = [...new Set(packages.map(pkg => pkg.duration).filter(Boolean))];
    return durs.sort((a, b) => {
      const numA = parseInt(a.match(/\d+/)?.[0] || '0');
      const numB = parseInt(b.match(/\d+/)?.[0] || '0');
      return numA - numB;
    });
  }, [packages]);

  const toggleCategory = (category) => {
    setExpandedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const clearFilters = () => {
    setFilters({
      priceRange: [0, 100000],
      duration: 'all',
      category: 'all',
      rating: 'all'
    });
    setSearchQuery('');
  };

  const getRandomRating = () => (Math.random() * 2 + 3).toFixed(1);
  const getRandomReviews = () => Math.floor(Math.random() * 500 + 50);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="flex items-center justify-center min-h-screen">
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div className="w-8 h-8 border-2 border-gray-200 rounded-full animate-spin"></div>
              <div className="absolute top-0 left-0 w-8 h-8 border-2 border-transparent border-t-gray-600 rounded-full animate-spin"></div>
            </div>
            <p className="text-gray-500 text-sm">Loading adventures...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!loading && filteredAndSortedPackages.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mountain className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-light text-gray-900 mb-4">No packages found for {destinationName}</h2>
          <p className="text-gray-500 mb-8">We're working on adding amazing packages for this destination.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/destination" className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors text-sm">
              Explore Other Destinations
            </Link>
            <Link to="/packages" className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
              View All Packages
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{destinationName} - Adventure Packages | Open Door Expeditions</title>
        <meta
          name="description"
          content={`Explore amazing adventure packages in ${destinationName}. Discover curated travel experiences with the best prices and itineraries.`}
        />
      </Helmet>

      {/* Minimal Hero Section */}
      <div className="relative h-[40vh] md:h-[50vh] w-full overflow-hidden bg-gray-50">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent"></div>
        
        {/* Hero Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center px-3 py-1 bg-white/80 backdrop-blur-sm rounded-full mb-6 text-xs text-gray-600">
              <MapPin className="w-3 h-3 mr-1" />
              Destination
            </div>
            
            <h1 className="text-3xl md:text-5xl font-light text-gray-900 mb-4">
              {destinationName}
            </h1>
            
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              {filteredAndSortedPackages.length} amazing {filteredAndSortedPackages.length === 1 ? 'package' : 'packages'} available
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Minimal Filters Sidebar */}
          <div className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-gray-50 rounded-xl p-6 sticky top-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-medium text-gray-900">Filters</h2>
                <button 
                  className="lg:hidden p-1 hover:bg-gray-200 rounded transition-colors"
                  onClick={() => setShowFilters(false)}
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              {/* Search */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search packages..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-black text-sm bg-white"
                  />
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-medium mb-3 text-gray-900 text-sm">Price Range</h3>
                <input
                  type="range"
                  min="0"
                  max="100000"
                  step="1000"
                  value={filters.priceRange[1]}
                  onChange={(e) => setFilters({...filters, priceRange: [0, parseInt(e.target.value)]})}
                  className="w-full accent-black"
                />
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>₹0</span>
                  <span>₹{filters.priceRange[1].toLocaleString()}</span>
                </div>
              </div>

              {/* Duration Filter */}
              <div className="mb-6">
                <h3 className="font-medium mb-3 text-gray-900 text-sm">Duration</h3>
                <select
                  value={filters.duration}
                  onChange={(e) => setFilters({...filters, duration: e.target.value})}
                  className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-black text-sm bg-white"
                >
                  <option value="all">All Durations</option>
                  {durations.map(duration => (
                    <option key={duration} value={duration}>{duration}</option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-medium mb-3 text-gray-900 text-sm">Category</h3>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({...filters, category: e.target.value})}
                  className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-black text-sm bg-white"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Clear Filters */}
              <button
                onClick={clearFilters}
                className="w-full px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors text-sm"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header with Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-light text-gray-900 mb-1">Available Packages</h2>
                <p className="text-gray-500 text-sm">
                  {filteredAndSortedPackages.length} packages found
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                {/* Currency Switcher */}
                <div className="hidden sm:block">
                  <CurrencySwitcher />
                </div>
                
                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-black text-sm bg-white"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="duration">Duration</option>
                </select>

                {/* View Mode Toggle */}
                <div className="flex border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-black text-white' : 'bg-white text-gray-600'}`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-black text-white' : 'bg-white text-gray-600'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                {/* Mobile Filter Button */}
                <button 
                  className="lg:hidden px-4 py-2 bg-black text-white rounded-lg flex items-center gap-2 text-sm"
                  onClick={() => setShowFilters(true)}
                >
                  <FiFilter className="w-4 h-4" />
                  Filters
                </button>
              </div>
            </div>

            {/* Packages Grid/List */}
            {filteredAndSortedPackages.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-6 h-6 text-gray-400" />
                </div>
                <p className="text-gray-600 mb-2">No packages found</p>
                <p className="text-gray-500 text-sm mb-6">Try adjusting your filters or search terms</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors text-sm"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className={viewMode === 'grid' 
                ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" 
                : "space-y-4"
              }>
                {filteredAndSortedPackages.map((pkg, index) => (
                  <motion.div
                    key={pkg._id || index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={viewMode === 'grid' 
                      ? "bg-white border border-gray-100 rounded-xl overflow-hidden group hover:shadow-lg transition-all duration-300"
                      : "bg-white border border-gray-100 rounded-xl overflow-hidden group hover:shadow-lg transition-all duration-300"
                    }
                  >
                    <Link 
                      to={`/packages/${pkg.slug || pkg.name?.toLowerCase().replace(/\s+/g, '-')}`}
                      state={{ packageData: pkg }}
                      className="block"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={pkg.images?.cardImage || pkg.images?.gallery?.[0] || "https://via.placeholder.com/400x300"}
                          alt={pkg.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        
                        {/* Badges */}
                        <div className="absolute top-3 left-3 flex gap-2">
                          {pkg.isFeatured && (
                            <span className="bg-black text-white px-2 py-1 rounded text-xs font-medium">
                              Featured
                            </span>
                          )}
                          {pkg.category?.name && (
                            <span className="bg-white/90 text-gray-800 px-2 py-1 rounded text-xs font-medium">
                              {pkg.category.name}
                            </span>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                            <FiHeart className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                            <FiShare2 className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="text-lg font-medium text-gray-900 group-hover:text-black transition-colors mb-2">
                          {pkg.name}
                        </h3>

                        <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            <span>{pkg.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{pkg.duration}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mb-4">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-3 h-3 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                              />
                            ))}
                          </div>
                          <span className="text-xs text-gray-500">
                            {getRandomRating()} ({getRandomReviews()} reviews)
                          </span>
                        </div>

                        <div className="flex justify-between items-center">
                          <div>
                            {pkg.originalPrice && pkg.originalPrice !== pkg.offerPrice && (
                              <span className="text-gray-400 line-through text-sm">
                                <Price amountINR={pkg.originalPrice} />
                              </span>
                            )}
                            <div className="text-xl font-medium text-gray-900">
                              <Price amountINR={pkg.offerPrice} />
                            </div>
                            <span className="text-xs text-gray-500">per person</span>
                          </div>
                          <div className="flex items-center gap-1 text-black group-hover:gap-2 transition-all duration-300">
                            <span className="text-sm font-medium">View Details</span>
                            <ArrowRight className="w-3 h-3" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail; 