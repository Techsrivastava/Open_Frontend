import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const routeSteps = [
  "Delhi",
  "Haridwar",
  "Barkot",
  "Yamunotri",
  "Uttarkashi",
  "Gangotri",
  "Guptkashi",
  "Kedarnath",
  "Chopta",
  "Badrinath",
  "Rudraprayag",
  "Rishikesh",
  "Delhi",
];

const RouteMap = () => {
  return (
    <div className="max-w-6xl mx-auto py-10 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-8">Chardham Yatra Route</h2>

      <div className="relative overflow-x-auto scrollbar-hide">
        <div className="flex md:flex-wrap justify-start md:justify-center items-center gap-4 md:gap-6 min-w-max">
          {routeSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex items-center gap-2 md:gap-4"
            >
              {/* Line Between Steps */}
              {index !== 0 && (
                <motion.span
                  className="h-1 w-8 md:w-12 bg-[#0E2D33] shrink-0"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                ></motion.span>
              )}

              {/* Step Icon and Text */}
              <div className="group relative flex flex-col items-center cursor-pointer shrink-0">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#0E2D33] flex items-center justify-center shadow-lg text-white"
                >
                  <MapPin size={18} className="md:size-18" />
                </motion.div>
                <p className="mt-1 md:mt-2 text-xs md:text-sm font-semibold text-gray-700 group-hover:text-[#0E2D33] transition">
                  {step}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RouteMap;
