import React, { useEffect, useState, Suspense, lazy } from 'react';
import { useDataFetching } from '../../hooks/useDataFetching';
import { prefetchCommonData, getDestinations } from '../../utils/dataFetching';
import { Helmet } from 'react-helmet-async';
import Loading from '../../components/Loading/Loading';
import SEO from '../../components/SEO/SEO';
import { generateHomePageSEO } from '../../utils/seoUtils';
import HeroSection from "../../components/Another/Hero";
import Banner from "../../components/Banner/Banner";
import Extra from "../../components/Extra/Extra";
import RecognitionsSection from "../../components/RecognitionsSection/RecognitionsSection";
import TabSection from "../../components/Tabs/TabSection";
import TestomonialSection from "../../components/Testomonial/TestomonialSection";
import TravelthemeCard from "../../components/TravelThemeCard/TravelthemeCard";
import VideoSlider from "../../components/VideoSlide/VideoSlide";
import DestinationCarousel from "../../components/📌 Destination/📌 DestinationCarousel";
import CTASection from "../../components/CTA/CTASection";
import { toast } from 'react-toastify';
import SocialMediaCrausal from '../../components/Social/SocialMediaCrausal';

// Lazy load components that fetch data
const CharDhamCards = lazy(() => import("../../components/charDhamCards/CardSlider"));
const CardCarousel = lazy(() => import("../../components/📌Carousel/CardCarousel"));

// Add new imports for package sections
const FeaturedPackages = lazy(() => import("../../components/PackageSections/FeaturedPackages"));
const TrendingPackages = lazy(() => import("../../components/PackageSections/TrendingPackages"));
const NewPackages = lazy(() => import("../../components/PackageSections/NewPackages"));
const TopRatedPackages = lazy(() => import("../../components/PackageSections/TopRatedPackages"));
const PackagesByCategory = lazy(() => import("../../components/PackageSections/PackagesByCategory"));
const PackagesByTag = lazy(() => import("../../components/PackageSections/PackagesByTag"));

// Fallback component that shows nothing
const EmptyFallback = () => null;

const Home = () => {
  const [cachedData, setCachedData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cache keys
  const PACKAGES_CACHE_KEY = 'home_packages_cache';
  const DESTINATIONS_CACHE_KEY = 'home_destinations_cache';
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  // Prefetch common data on component mount
  useEffect(() => {
    prefetchCommonData();
  }, []);

  // Fetch all packages and use first 6 as featured
  const { 
    data: packagesData,
    loading: packagesLoading,
    error: packagesError
  } = useDataFetching('/api/packages', { limit: 6 });

  // Fetch destinations from packages
  const { 
    data: destinationsData,
    loading: destinationsLoading,
    error: destinationsError
  } = useDataFetching('/api/packages', { limit: 4 }, {
    transform: async (data) => {
      const destinations = await getDestinations();
      return destinations.slice(0, 4); // Get first 4 destinations
    }
  });

  // Cache management
  useEffect(() => {
    const checkAndUpdateCache = () => {
      const now = Date.now();
      // Check packages cache
      try {
        const packagesCache = localStorage.getItem(PACKAGES_CACHE_KEY);
        if (packagesCache) {
          const { data, timestamp } = JSON.parse(packagesCache);
          if (now - timestamp < CACHE_DURATION) {
            setCachedData(prev => ({ ...prev, packages: data }));
            console.log('Loaded packages from localStorage cache');
          }
        }
      } catch (err) {
        console.error('Error accessing localStorage for packages:', err);
      }
      // Check destinations cache
      try {
        const destinationsCache = localStorage.getItem(DESTINATIONS_CACHE_KEY);
        if (destinationsCache) {
          const { data, timestamp } = JSON.parse(destinationsCache);
          if (now - timestamp < CACHE_DURATION) {
            setCachedData(prev => ({ ...prev, destinations: data }));
            console.log('Loaded destinations from localStorage cache');
          }
        }
      } catch (err) {
        console.error('Error accessing localStorage for destinations:', err);
      }
    };
    checkAndUpdateCache();
  }, []);

  // Update cache when new data arrives
  useEffect(() => {
    if (packagesData?.data) {
      try {
        localStorage.setItem(PACKAGES_CACHE_KEY, JSON.stringify({
          data: packagesData.data,
          timestamp: Date.now()
        }));
      } catch (err) {
        console.error('Error saving packages to localStorage:', err);
      }
    }
  }, [packagesData]);

  useEffect(() => {
    if (destinationsData) {
      try {
        localStorage.setItem(DESTINATIONS_CACHE_KEY, JSON.stringify({
          data: destinationsData,
          timestamp: Date.now()
        }));
      } catch (err) {
        console.error('Error saving destinations to localStorage:', err);
      }
    }
  }, [destinationsData]);

  // Generate SEO data
  const seoData = generateHomePageSEO();

  // Use cached data if available, otherwise fallback to empty array
  const packages = Array.isArray(packagesData?.data) && packagesData.data.length > 0
    ? packagesData.data
    : (cachedData?.packages || []);
  const featuredDestinations = Array.isArray(destinationsData) && destinationsData.length > 0
    ? destinationsData
    : (cachedData?.destinations || []);

  useEffect(() => {
    if (destinationsError || !featuredDestinations.length) {
      const message = `Some destinations failed to load.\n${destinationsError ? `Error: ${destinationsError.message || String(destinationsError)}` : ''}\n${!featuredDestinations.length ? 'Possible reasons: API/network issue, or localStorage not available on mobile.' : ''}`;
      if (typeof toast === 'function') {
        toast.error(message);
      } else {
        window.alert(message);
      }
    }
  }, [destinationsError, featuredDestinations]);

  return (
    <>
      <SEO {...seoData} /> 
      <HeroSection />
      <Extra />
      {/* <DestinationCarousel /> */}
      <Suspense fallback={<EmptyFallback />}>
          <FeaturedPackages />
        </Suspense>
      <Suspense fallback={<EmptyFallback />}>
        <CharDhamCards />
      </Suspense>
     
      <TravelthemeCard />
      {/* <Banner /> */}
      {/* New Package Sections */}
      <div className="space-y-12">
      <Suspense fallback={<EmptyFallback />}>
          <TrendingPackages />
        </Suspense>
      
      
        {/* <Suspense fallback={<EmptyFallback />}>
          <NewPackages />
        </Suspense> */}
        <Suspense fallback={<EmptyFallback />}>
          <TopRatedPackages />
        </Suspense>
        {/* Example: By Category and By Tag */}
        {/* <Suspense fallback={<EmptyFallback />}>
          <PackagesByCategory category="Adventure" />
        </Suspense> */}
        {/* <Suspense fallback={<EmptyFallback />}>
          <PackagesByTag tag="Family" />
        </Suspense> */}
      </div>
      {/* <TabSection /> */}
      <Suspense fallback={<EmptyFallback />}>
        <CardCarousel />
      </Suspense>
      {/* <SocialMediaCrausal /> */}
      {/* <VideoSlider /> */}
      <TestomonialSection />
      {/* <RecognitionsSection /> */}
      {/* <CTASection /> */}
      {/* Inline error for packages */}
      {(packagesError || !packages.length) && (
        <div className="text-red-500 text-center mt-4">
          Some packages failed to load.<br />
          {packagesError && <span>Error: {packagesError.message || String(packagesError)}</span>}<br />
          {(!packages.length) && <span>Possible reasons: API/network issue, or localStorage not available on mobile.</span>}
        </div>
      )}
    </>
  );
};

export default Home;
