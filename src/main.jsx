import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import "./index.css";

import { AuthProvider } from "./context/AuthContext";
import { HelmetProvider } from "react-helmet-async";
import Layout from "./Layout";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import TermsandCondition from "./Pages/Terms & Conditions";
import Chardham from "./Pages/chardham/Chardham";
import ComingSoon from "./Pages/ComingSoon";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import BookingConfirmationPage from "./Pages/BookingConfirmationPage/BookingConfirmationPage";
import BookingSuccessPage from "./Pages/BookingSuccessPage/BookingSuccessPage";
import CancellationRefund from "./Pages/CancellationRefund/CancellationRefund";
import Expedition from "./Pages/Expeditions/Expeditions";
import { CurrencyProvider } from "./CurrencyContext.jsx";

// Loading component
const Loading = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0E2D33]"></div>
  </div>
);

// Lazy load components
const Home = lazy(() => import("./Pages/Home/Home"));
const About = lazy(() => import("./Pages/About/About"));
const Contact = lazy(() => import("./Pages/Contact/Contact"));
const Packages = lazy(() => import("./Pages/Packages/Packages"));
const PackageDetailPage = lazy(() => import("./Pages/PackageDetailPage/PackageDetailPage"));
const UserLogin = lazy(() => import("./Pages/Auth/UserLogin"));
const UserSignup = lazy(() => import("./Pages/Auth/UserSignup"));
const UserProfile = lazy(() => import("./Pages/Auth/UserProfile"));
const BookingPage = lazy(() => import("./Pages/BookingPage/BookingPage"));
const Destination = lazy(() => import("./Pages/Destination/Destination"));
const Treks = lazy(() => import("./Pages/Treks/Treks"));
const Spiritual = lazy(() => import("./Pages/Spiritual/Spiritual"));
const Backpacking = lazy(() => import("./Pages/Backpacking/Backpacking"));
const DestinationDetail = lazy(() => import("./Pages/Destination/DestinationDetail"));
const Blogs = lazy(() => import("./Pages/Blogs/Blogs"));
const BlogPost = lazy(() => import("./Pages/Blogs/BlogPost"));
const TrippyGirlsOnlyTrips = lazy(() => import("./Pages/TrippyGirlsOnlyTrips/TrippyGirlsOnlyTrips"));
const CorporateTrippySpace = lazy(() => import('./Pages/CorporateTrippySpace/CorporateTrippySpace'));
const TravelCoupon = lazy(() => import('./Pages/TravelCoupon/TravelCoupon'));
const WorkWithUs = lazy(() => import('./Pages/WorkWithUs/WorkWithUs'));
const Adventure = lazy(() => import('./Pages/Adventure/Adventure'));
const AdventureActivities = lazy(() => import('./Pages/Adventure/AdventureActivities'));
const WeekendTrips = lazy(() => import('./Pages/Adventure/WeekendTrips'));
const FamilyHolidays = lazy(() => import('./Pages/Adventure/FamilyHolidays'));
const ShippingDelivery = lazy(() => import('./Pages/ShippingDelivery/ShippingDelivery'));

// Create App component to wrap providers
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={
          <Suspense fallback={<Loading />}>
            <Home />
          </Suspense>
        } />
        <Route path="about" element={
          <Suspense fallback={<Loading />}>
            <About />
          </Suspense>
        } />
        <Route path="contact" element={
          <Suspense fallback={<Loading />}>
            <Contact />
          </Suspense>
        } />
        <Route path="packages" element={
          <Suspense fallback={<Loading />}>
            <Packages />
          </Suspense>
        } />
        <Route path="packages/:slug" element={
          <Suspense fallback={<Loading />}>
            <PackageDetailPage />
          </Suspense>
        } />
        <Route path="booking/:id" element={
          <Suspense fallback={<Loading />}>
            <ProtectedRoute>
              <BookingPage />
            </ProtectedRoute>
          </Suspense>
        } />
        <Route path="login" element={
          <Suspense fallback={<Loading />}>
            <UserLogin />
          </Suspense>
        } />
        <Route path="signup" element={
          <Suspense fallback={<Loading />}>
            <UserSignup />
          </Suspense>
        } />
        <Route path="profile" element={
          <Suspense fallback={<Loading />}>
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>
          </Suspense>
        } />
        <Route path="destination" element={
          <Suspense fallback={<Loading />}>
            <Destination />
          </Suspense>
        } />
        <Route path="destination/:state/:city" element={
          <Suspense fallback={<Loading />}>
            <DestinationDetail />
          </Suspense>
        } />
        <Route path="destination/:slug" element={
          <Suspense fallback={<Loading />}>
            <DestinationDetail />
          </Suspense>
        } />
        <Route path="treks" element={
          <Suspense fallback={<Loading />}>
            <Treks />
          </Suspense>
        } />
        <Route path="char-dham" element={
          <Suspense fallback={<Loading />}>
            <Chardham />
          </Suspense>
        } />
        <Route path="spiritual-trips" element={
          <Suspense fallback={<Loading />}>
            <Spiritual />
          </Suspense>
        } />
        <Route path="backpacking-trips" element={
          <Suspense fallback={<Loading />}>
            <Backpacking />
          </Suspense>
        } />
        <Route path="privacy-policy" element={
          <Suspense fallback={<Loading />}>
            <PrivacyPolicy />
          </Suspense>
        } />
        <Route path="terms-and-conditions" element={
          <Suspense fallback={<Loading />}>
            <TermsandCondition />
          </Suspense>
        } />
        <Route path="booking-confirmation" element={
          <Suspense fallback={<Loading />}>
            <BookingConfirmationPage />
          </Suspense>
        } />
        <Route path="booking-success" element={
          <Suspense fallback={<Loading />}>
            <BookingSuccessPage />
          </Suspense>
        } />
        <Route path="blogs" element={
          <Suspense fallback={<Loading />}>
            <Blogs />
          </Suspense>
        } />
        <Route path="blogs/:id" element={
          <Suspense fallback={<Loading />}>
            <BlogPost />
          </Suspense>
        } />
        <Route path="trippy-girls-only-trips" element={
          <Suspense fallback={<Loading />}>
            <TrippyGirlsOnlyTrips />
          </Suspense>
        } />
        <Route path="corporate-trippy-space" element={
          <Suspense fallback={<Loading />}>
            <CorporateTrippySpace />
          </Suspense>
        } />
        <Route path="travel-coupon" element={
          <Suspense fallback={<Loading />}>
            <TravelCoupon />
          </Suspense>
        } />
        <Route path="work-with-us" element={
          <Suspense fallback={<Loading />}>
            <WorkWithUs />
          </Suspense>
        } />
        <Route path="adventure" element={
          <Suspense fallback={<Loading />}>
            <Adventure />
          </Suspense>
        } />
        <Route path="adventure/activities" element={
          <Suspense fallback={<Loading />}>
            <AdventureActivities />
          </Suspense>
        } />
        <Route path="weekend-trips" element={
          <Suspense fallback={<Loading />}>
            <WeekendTrips />
          </Suspense>
        } />
        <Route path="family-holidays" element={
          <Suspense fallback={<Loading />}>
            <FamilyHolidays />
          </Suspense>
        } />
        <Route path="cancellation-refund" element={
          <Suspense fallback={<Loading />}>
            <CancellationRefund />
          </Suspense>
        } />
        <Route path="shipping-delivery" element={
          <Suspense fallback={<Loading />}>
            <ShippingDelivery />
          </Suspense>
        } />
        <Route path="/expeditions" element={
          <Suspense fallback={<Loading />}>
            <Expedition />
          </Suspense>
        } />
        <Route path="*" element={<ComingSoon />} />
      </Route>
    </Routes>
  );
};

const root = createRoot(document.getElementById("root"));
root.render(
  <HelmetProvider>
    <BrowserRouter>
      <AuthProvider>
        <CurrencyProvider>
          <App />
        </CurrencyProvider>
      </AuthProvider>
    </BrowserRouter>
  </HelmetProvider>
);