import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCity,
  faBuilding,
  faLandmark,
  faWarehouse,
  faHotel,
  faUniversity,
  faMonument,
  faTowerBroadcast,
  faBridge,
  faIndustry,
} from "@fortawesome/free-solid-svg-icons";

const cities = [
  { name: "All", icon: faCity },
  { name: "Delhi", icon: faBuilding },
  { name: "Mumbai", icon: faLandmark },
  { name: "Kolkata", icon: faWarehouse },
  { name: "Chennai", icon: faHotel },
  { name: "Bangalore", icon: faUniversity },
  { name: "Hyderabad", icon: faMonument },
  { name: "Jaipur", icon: faTowerBroadcast },
  { name: "Ahmedabad", icon: faBridge },
  { name: "Pune", icon: faIndustry },
];

const CityList = ({ activeCity, onCitySelect }) => {
  return (
    <div className="flex justify-center">
      <div className="flex items-center space-x-4 overflow-x-auto gap-2 scrollbar-hide pb-4 snap-x snap-mandatory w-full">
        {cities.map((city, index) => (
          <div
            key={index}
            onClick={() => onCitySelect(city.name)}
            className={`cursor-pointer flex flex-col items-center space-y-1 transition-all duration-300 snap-center ${
              activeCity === city.name ? "border-b-2 border-[#0E2D33]" : ""
            }`}
          >
            <div className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0E2D33]">
              <FontAwesomeIcon
                icon={city.icon}
                className="text-md sm:text-xl text-white"
              />
            </div>
            <span className="text-[12px] md:text-sm font-medium text-center whitespace-nowrap w-max overflow-hidden">
              {city.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CityList;
