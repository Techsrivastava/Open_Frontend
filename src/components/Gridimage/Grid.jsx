const destinations = [
  {
    name: "Andaman and Nicobar Islands",
    image: "https://images.pexels.com/photos/1450366/pexels-photo-1450366.jpeg",
  },
  {
    name: "Kashmir",
    image: "https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg",
  },
  {
    name: "Kasol",
    image: "https://images.pexels.com/photos/1230665/pexels-photo-1230665.jpeg",
  },
  {
    name: "Kerala",
    image: "https://images.pexels.com/photos/678527/pexels-photo-678527.jpeg",
  },
  {
    name: "Leh Ladakh",
    image: "https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg",
  },
  {
    name: "Manali",
    image: "https://images.pexels.com/photos/417142/pexels-photo-417142.jpeg",
  },
  {
    name: "Spiti Valley",
    image: "https://images.pexels.com/photos/315566/pexels-photo-315566.jpeg",
  },
];

const getMobileCardClasses = (index) => {
  if (index === 0) return "col-span-4 h-[160px]";
  if (index === 1 || index === 2) return "col-span-2 h-[80px]";
  if (index >= 3 && index <= 5) return "col-span-1 h-[80px]";
  return "col-span-4 h-[80px]";
};

const getDesktopCardClasses = (index) => {
  if (index === 0) return "md:col-span-2 md:row-span-2 md:h-[331px]";
  if (index === 1) return "md:col-span-2 md:h-[160px]";
  if (index >= 2 && index <= 5) return "md:col-span-1 md:h-[160px]";
  return "md:col-span-1 md:w-[366px] lg:w-[580px] md:h-[160px]";
};

const DestinationGrid = () => {
  return (
    <div className="px-2 py-6 md:px-8 lg:px-24 lg:py-12">
      <div className="mb-2">
        <p className="text-sm px-1 text-gray-500 tracking-widest">CATEGORY</p>
        <h2 className="text-[1.6rem] md:text-[2rem] font-bold text-black leading-tight">
          Top Destination
        </h2>
      </div>

      <div className="grid grid-cols-3 py-6 md:grid-cols-4 gap-2 md:gap-3">
        {destinations.map((destination, index) => (
          <div
            key={index}
            className={`relative overflow-hidden rounded-xl md:rounded-2xl shadow-lg group transition-transform duration-300 hover:scale-[1.02] 
              ${getMobileCardClasses(index)} 
              ${getDesktopCardClasses(index)}`}
          >
            <img
              className="w-full h-full object-cover rounded-xl md:rounded-2xl transition-transform duration-300 group-hover:scale-105"
              src={destination.image}
              alt={destination.name}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-end p-2 md:p-4 rounded-xl md:rounded-2xl">
              <h3 className="text-white text-xs md:text-lg font-extrabold drop-shadow-lg">
                {destination.name}
              </h3>
              <span className="text-white text-[10px] md:text-xs font-medium">
                Browse
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DestinationGrid;
