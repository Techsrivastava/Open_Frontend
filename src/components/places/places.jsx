import { motion } from "framer-motion";

const places = [
  {
    name: "Tungnath Temple",
    description:
      "Located in Rudraprayag and part of the Panch Kedar Temples, the Tungnath Temple is among the highest Shiva temples.",
    image: "https://res.cloudinary.com/dwy4ywisc/image/upload/v1743537724/char-dham/pn6u2kpz6rjxs9i3goin.jpg",
  },
  {
    name: "Rudranath Temple",
    description:
      "Another temple that forms the Panch Kedar, this beautiful Shiva Temple is where the face of Lord Shiva manifested.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq0GAvOUNf8aHmbUKG9h7XoCTAxLP7lqgzSQ&s",
  },
  {
    name: "Madhyamaheshwar Temple",
    description:
      "It is here where the navel of the bull form of Lord Shiva was seen when he transformed to escape the Pandavas.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOFcLtZHzICkmmJb0M-iRWLLZszoBkLmLiXQ&s",
  },
  {
    name: "Kedarnath Temple",
    description:
      "One of the twelve Jyotirlingas, Kedarnath Temple is dedicated to Lord Shiva and is a key pilgrimage site.",
    image: "https://images.pexels.com/photos/16152405/pexels-photo-16152405.jpeg",
  },
  {
    name: "Badrinath Temple",
    description:
      "Dedicated to Lord Vishnu, Badrinath Temple is one of the most significant pilgrimage sites in India.",
    image: "https://res.cloudinary.com/dwy4ywisc/image/upload/v1743536941/char-dham/jpuvmwocaojikcawberj.jpg",
  },
  {
    name: "Dhari Devi Temple",
    description:
      "Located on the banks of the Alaknanda River in Uttarakhand, Dhari Devi Temple is considered the guardian deity of Uttarakhand and is revered as the protector of the Char Dham.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlMPVSd97At06W1labiDj06eCXXi8FPOF4kg&s",
  },
  {
    name: "Devprayag",
    description:
      "Devprayag is the sacred confluence of the Alaknanda and Bhagirathi rivers, which meet to form the holy Ganga. It holds immense religious importance and is considered the starting point of the Ganges.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2UDFXVMrAWyD_jVn2naEIkac1Q04CLB5aTw&s",
  },
  {
    name: "Mana Village",
    description:
      "Mana is the last Indian village near the Indo-Tibet border, located just 3 km from Badrinath. Known for its mythological significance, it features caves like Vyas Gufa and Ganesh Gufa.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnYyBFl08UsjI4BboO0kNGJw9c5WhtR_64rA&s",
  }
];



export default function ChardhamPlaces() {
  return (
    <section className="py-10 px-5 text-center">
      <h2 className="text-3xl font-bold mb-6">Top Places to Visit with Chardham Yatra</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-center">
        {places.map((place, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="w-[320px] rounded-2xl shadow-lg overflow-hidden bg-white"
          >
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img
                src={place.image}
                alt={place.name}
                className="w-full h-48 object-cover rounded-t-2xl"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{place.name}</h3>
                <p className="text-sm text-gray-600 mt-2">{place.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
