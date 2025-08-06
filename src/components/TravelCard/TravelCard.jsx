// import { FiMapPin, FiStar } from 'react-icons/fi';


// const TravelCard = ({ tour }) => {
    
//   return (
//     <div className="relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 group">
//       <div className="relative">
//         <img
//           src={tour.image}
//           alt={tour.title}
//           className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
//         />

//         <div className="absolute top-3 left-3 flex flex-wrap gap-2">
//           {tour.badges.map((badge, index) => (
//             <span
//               key={index}
//               className={`px-2 py-1 text-xs font-semibold rounded-full ${
//                 badge === 'Best Seller' ? 'bg-blue-600 text-white' :
//                 badge === 'Group Tours' ? 'bg-green-600 text-white' :
//                 'bg-gray-600 text-white'
//               }`}
//             >
//               {badge}
//             </span>
//           ))}
//         </div>

//         <span className="absolute top-3 right-3 bg-yellow-300 text-gray-800 font-bold px-2 py-1 rounded-md text-xs">
//           {tour.discount}
//         </span>

//         <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-4 text-white">
//           <h3 className="text-lg font-semibold mb-1">{tour.title}</h3>
//         </div>
//       </div>

//       <div className="p-4">
//         <div className="flex items-center text-gray-600 text-sm mb-2">
//           <FiMapPin className="mr-1" />
//           <span>{tour.location}</span>
//         </div>

//         <div className="flex items-center justify-between mb-2">
//           <span className="text-sm text-gray-600">{tour.duration}</span>
//           <span className="text-sm text-gray-600">•</span>
//           <span className="text-sm text-gray-600">{tour.dateRange}</span>
//         </div>

//         <div className="flex items-center gap-2 mb-2">
//           <span className="text-sm text-gray-400 line-through">₹{tour.originalPrice}</span>
//           <span className="text-xl font-bold text-blue-600">₹{tour.discountedPrice}</span>
//         </div>

//         <div className="flex items-center text-yellow-500">
//           <FiStar className="mr-1" />
//           <span className="text-sm font-semibold">{tour.rating}</span>
//           <span className="text-xs text-gray-500 ml-1">({tour.reviews} reviews)</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TravelCard;
