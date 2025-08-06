import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { fetchGoogleReviews } from "../../services/googleReviews";
import "swiper/css";
import "swiper/css/navigation";

// Star rating component
const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-gray-300"}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 7.91l6.572-.955L10 1l2.939 5.955 6.572.955-4.756 3.635 1.123 6.545z" />
      </svg>
    );
  }
  return <div className="flex items-center">{stars}</div>;
};

// Individual review card
const ReviewCard = ({ review }) => (
  <div className="bg-white p-6 rounded-lg shadow-md h-full flex flex-col justify-between min-h-[220px]">
    <div>
      <div className="flex items-center mb-4">
        <img
          src={review.profile_photo_url}
          alt={review.author_name}
          className="w-12 h-12 rounded-full mr-4"
        />
        <div>
          <p className="font-semibold text-gray-800">{review.author_name}</p>
          <p className="text-sm text-gray-500">{review.relative_time_description}</p>
        </div>
      </div>
      <StarRating rating={review.rating} />
      <p className="text-gray-600 mt-4 text-sm leading-relaxed">
        {review.text.substring(0, 150)}
        {review.text.length > 150 && "..."}
      </p>
    </div>
  </div>
);

// Header for the Google Reviews widget
const GoogleReviewsHeader = ({ rating, totalReviews }) => (
  <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
    <div className="flex items-center">
      <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-8 h-8 mr-3" />
      <span className="text-2xl font-semibold text-gray-800">Google Reviews</span>
    </div>
    <div className="flex items-center mt-4 sm:mt-0">
      {/* Only display rating if it's a valid number and greater than 0 */}
      {typeof rating === 'number' && rating > 0 && (
        <>
          <span className="text-2xl font-bold text-gray-800 mr-2">{rating.toFixed(1)}</span>
          <StarRating rating={rating} />
        </>
      )}
      {typeof totalReviews === 'number' && totalReviews > 0 && (
        <span className="ml-2 text-gray-500">({totalReviews})</span>
      )}
    </div>
  </div>
);

const TestimonialSection = () => {
  const [reviewsData, setReviewsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getReviews = async () => {
      try {
        const fetchedReviews = await fetchGoogleReviews();
        setReviewsData(fetchedReviews || {});
      } catch (error) {
        console.error("Failed to load Google reviews for testimonial section:", error);
        setReviewsData(null);
      } finally {
        setLoading(false);
      }
    };
    getReviews();
  }, []);

  if (loading || !reviewsData || !reviewsData.reviews || reviewsData.reviews.length === 0) {
    return null; // Don't render if loading or if data is incomplete
  }

  // Use default values to prevent crash if properties are missing
  const { reviews, rating = 0, user_ratings_total = 0 } = reviewsData;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#f7f8fa] p-8 rounded-lg shadow-sm">
          <GoogleReviewsHeader rating={rating} totalReviews={user_ratings_total} />
          
          <div className="relative">
            <Swiper
              modules={[Navigation]}
              spaceBetween={30}
              slidesPerView={1}
              navigation={{
                nextEl: ".swiper-button-next-custom",
                prevEl: ".swiper-button-prev-custom",
              }}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="pb-10"
            >
              {reviews.map((review, index) => (
                <SwiperSlide key={index}>
                  <ReviewCard review={review} />
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="swiper-button-prev-custom absolute top-1/2 -translate-y-1/2 left-0 text-orange-500 cursor-pointer p-2 z-10">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
            </div>
            <div className="swiper-button-next-custom absolute top-1/2 -translate-y-1/2 right-0 text-orange-500 cursor-pointer p-2 z-10">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection; 