import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import { useState } from "react";
import { FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaBed, FaMountain, FaClipboardList, FaExclamationTriangle } from "react-icons/fa";
import Slider from "../../components/ChardhamSlider/Slider";
import RouteMap from "../../components/RouteMap/RouteMap";
import ChardhamPlaces from "../../components/places/places";
import CharDhamFAQ from "../../components/Chardham Faq/Chardham Faq";
import { Helmet } from "react-helmet-async";

const images = [
  { url: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740387481/char%20dham/iogxw05jndlfdkxflccs.jpg", title: "Kedarnath Temple" },
  { url: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740380233/char%20dham/asxtdslf7aagnkv0cygz.jpg", title: "Badrinath Temple" },
 
  { url: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740380234/char%20dham/rkkp39n8mv4hi5sltymr.jpg", title: "Yamunotri Temple" },
  { url: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740380233/char%20dham/hvmfwsse3w41mg7opkcd.jpg", title: "Gangotri Temple" },
];

const Chardham = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const infoCards = [
    { icon: <FaMapMarkerAlt />, title: "Location", description: "Visit the sacred Char Dham temples in Uttarakhand." },
    { icon: <FaCalendarAlt />, title: "Opening Dates", description: "Yatra starts from April 30, 2025." },
    { icon: <FaUsers />, title: "Pilgrims Count", description: "Last year, over 30 lakh devotees visited." },
    { icon: <FaBed />, title: "Accommodation", description: "Book in advance for a hassle-free journey." },
    { icon: <FaMountain />, title: "Altitude & Preparation", description: "Prepare for high-altitude travel." },
    { icon: <FaClipboardList />, title: "Registration", description: "Online and offline registrations available." },
    { icon: <FaExclamationTriangle />, title: "Safety Tips", description: "Follow government guidelines for a safe trip." },
  ];

  return (
    <>
   
    <div className="max-w-7xl  mx-auto p-6">
       <Helmet>
        <title>Char Dham Yatra - Sacred Pilgrimage in Uttarakhand</title>
        <meta name="description" content="Plan your Char Dham Yatra 2025. Visit Yamunotri, Gangotri, Kedarnath & Badrinath Temples in Uttarakhand with 15+ years of experience." />
        <meta name="keywords" content="Char Dham, Yatra, Kedarnath, Badrinath, Yamunotri, Gangotri, Uttarakhand, Pilgrimage, Travel" />
        <meta property="og:title" content="Char Dham Yatra - Sacred Pilgrimage" />
        <meta property="og:description" content="Book your Char Dham Yatra tour for 2025. Visit the 4 sacred shrines in Uttarakhand with trusted guides and hassle-free planning." />
        <meta property="og:image" content="https://res.cloudinary.com/dayjs5sjj/image/upload/v1740387481/char%20dham/iogxw05jndlfdkxflccs.jpg" />
      </Helmet>

   {/* Main Swiper */}
   <Swiper
        modules={[Navigation,  Thumbs]}
       
       
        spaceBetween={10}
        thumbs={{ swiper: thumbsSwiper }}
        className="rounded-xl overflow-hidden shadow-lg"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div className="relative">
              <img
                src={image.url}
                alt={image.title}
                className="w-full md:max-h-screen object-cover rounded-lg"
              />
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-4 py-2 rounded-lg md:text-lg md:font-semibold">
                {image.title}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnails Swiper */}
      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView={4}
        freeMode
        watchSlidesProgress
        modules={[FreeMode, Thumbs]}
        className="mt-4 cursor-pointer"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index} className="flex justify-center">
            <img
              src={image.url}
              alt={image.title}
              className="md:w-full md:h-34 object-cover rounded-md border-2 border-transparent hover:border-indigo-600 transition-all"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-12 grid grid-cols-1 grid-cols-2 md:grid-cols-7 gap-4">
  {infoCards.map((card, index) => (
    <div
      key={index}
      className="w-full bg-white p-4 rounded-xl shadow-lg flex flex-col items-center text-center text-sm"
    >
      <div className="text-1xl text-[#0E2D33] mb-2">{card.icon}</div>
      <h3 className="text-md font-bold text-gray-800">{card.title}</h3>
      <p className="mt-1 text-gray-600">{card.description}</p>
    </div>
  ))}
</div>


     {/* Detailed Information Section */}
<div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
  {/* Image First on Mobile */}
  <div className="order-1 md:order-2">
    <img
      src="https://images.pexels.com/photos/15031440/pexels-photo-15031440.jpeg"
      alt="Char Dham Yatra"
      className="w-full h-auto rounded-lg shadow-lg"
    />
  </div>

  {/* Text Content */}
  <div className="order-2 md:order-1">
    <h2 className="text-3xl font-bold text-gray-800 mb-4">About Char Dham Yatra</h2>
    <p className="text-gray-600 mb-4">
      With 15+ Years & 10000+ Successful Tours, We Make Your Kedarnath, Badrinath, Gangotri & Yamunotri Yatra Memorable.
    </p>
    <p className="text-gray-600 mb-4">
      Uttarakhand, also known as Devbhoomi or 'Land of the Gods', is home to many ancient temples and shrines. Char Dham Yatra includes visiting four sacred shrines: Yamunotri, Gangotri, Kedarnath, and Badrinath, which must be visited in a particular sequence.
    </p>
    <p className="text-gray-600 mb-4">
      The Char Dham Yatra 2025 will commence on April 30. Gangotri & Yamunotri temples open on April 30, Kedarnath on May 2, and Badrinath on May 4. Online and offline registration processes will begin soon.
    </p>
    <p className="text-gray-600">
      Last year, over 30 lakh devotees visited these temples. Due to increasing pilgrims, early booking and proper planning are advised for a smooth journey.
    </p>
  </div>
</div>

      {/* New Section for Char Dham Temples */}
<div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
  {[
    {
      title: "Yamunotri Dham Temple",
      description: "Dedicated to the Goddess Yamuna, Yamunotri Temple forms the first leg of the 4 Dhams Yatra. The temple is located at a height of 10,606 ft. and worships the River Yamuna, which is considered sacred.",
      image: "data:image/jpeg;base64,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"
    },
    {
      title: "Gangotri Dham Temple",
      description: "The temple of Goddess Ganga, the Gangotri Temple is another important stop in the 4 Dham Yatra. Located near the source of the River Ganga, it is a place of great spiritual significance.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHGTDwYRrP2Y_AkelpjeZb5-rI2iu35gkzew&s"
    },
    {
      title: "Kedarnath Dham Temple",
      description: "A significant temple of the 4 Dham Yatra, the Kedarnath Temple is dedicated to Lord Shiva. Situated at a height of 11,745 ft., it is one of the twelve jyotirlingas in India.",
      image: "https://images.pexels.com/photos/16152405/pexels-photo-16152405.jpeg"
    },
    {
      title: "Badrinath Dham Temple",
      description: "The final stop in the Char Dham Yatra, Badrinath Temple is dedicated to Lord Vishnu. Nestled in the Himalayas, it is one of the most revered pilgrimage sites for Hindus.",
      image: "https://res.cloudinary.com/dwy4ywisc/image/upload/v1743536941/char-dham/jpuvmwocaojikcawberj.jpg"
    }
  ].map((temple, index) => (
    <div key={index} className="flex flex-col md:flex-row items-center gap-6">
      <img src={temple.image} alt={temple.title} className="md:w-1/2 h-auto rounded-lg shadow-lg" />
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{temple.title}</h2>
        <p className="text-gray-600">{temple.description}</p>
      </div>
    </div>
  ))}
</div>
{/* yaha add karna hai  */}
<div className="flex flex-col items-center justify-center min-h-screen bg-gray-50  p-6">
      <Slider />
    </div>
    <RouteMap/>
    <ChardhamPlaces/>
    <CharDhamFAQ/>
    <div className="container mx-auto p-6 bg-gray-100 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center text-[#0E2D33] mb-6">
        More About Char Dham Pilgrimage Tours
      </h1>
      <p className="text-gray-700 text-lg mb-4">
        When we say Char Dham, we usually mean four pilgrimage sites that were established by Adi Shankaracharya in the 8th century AD: Badrinath, Dwarka, Puri, and Rameswaram. However, another pilgrimage circuit consists of Badrinath, Kedarnath, Gangotri, and Yamunotri in Uttarakhand.
      </p>
      <p className="text-gray-700 text-lg mb-4">
        The Char Dham Yatra 2025 will be attended by thousands of devotees, offering a deeply spiritual experience amid breathtaking landscapes.
      </p>
      
      <h2 className="text-2xl font-semibold text-[#0E2D33] mt-6">Opening & Closing Dates (2025)</h2>
      <table className="w-full mt-4 border-collapse border border-gray-300">
        <thead>
          <tr className="bg-[#0E2D33]">
            <th className="border text-white border-gray-300 px-4 py-2">Temple Name</th>
            <th className="border text-white border-gray-300 px-4 py-2">Opening Date</th>
            <th className="border text-white border-gray-300 px-4 py-2">Closing Date</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-2">Gangotri Dham</td>
            <td className="border border-gray-300 px-4 py-2">30 April 2025 </td>
            <td className="border border-gray-300 px-4 py-2">October</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">Yamunotri Dham</td>
            <td className="border border-gray-300 px-4 py-2">30 April 2025 </td>
            <td className="border border-gray-300 px-4 py-2">October</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">Kedarnath Dham</td>
            <td className="border border-gray-300 px-4 py-2">2 May 2025 </td>
            <td className="border border-gray-300 px-4 py-2">October</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">Badrinath Dham</td>
            <td className="border border-gray-300 px-4 py-2">4 May 2025 </td>
            <td className="border border-gray-300 px-4 py-2">November</td>
          </tr>
        </tbody>
      </table>
      
      <h2 className="text-2xl font-semibold text-[#0E2D33] mt-6">How to Reach Char Dham?</h2>
      <ul className="list-disc ml-6 text-lg text-gray-700">
        <li><strong>By Flight:</strong> Nearest airport: Jolly Grant Airport, Dehradun.</li>
        <li><strong>By Train:</strong> Nearest railway stations: Dehradun (for Yamunotri & Gangotri), Rishikesh/Haridwar (for Kedarnath & Badrinath).</li>
        <li><strong>By Road:</strong> Direct roads available for Gangotri & Badrinath. Trekking required for Yamunotri (6 km) & Kedarnath (14 km from Gaurikund).</li>
      </ul>
      
      <p className="text-gray-700 text-lg mt-4">
        The journey to Char Dham is not only a spiritual quest but also an opportunity to witness the scenic beauty of the Himalayas. Whether by road, train, or flight, devotees can access these holy sites with ease.
      </p>
    </div>
    </div>
   
    </>
  );
};

export default Chardham;
