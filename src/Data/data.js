import backpackingHero from '../assets/backpacking 1.jpeg';
import groupHiking from '../assets/backpacking 2.jpeg';
import desertAdventure from '../assets/backpacking 3.jpeg';
import mountainView from '../assets/backpacking 4.jpeg';
import Dham1 from '../assets/Dham 1.jpeg';
import Dham2 from '../assets/Dham 2.jpeg';
import Dham3 from '../assets/Dham 3.jpeg';
import Dham4 from '../assets/Dham 4.jpeg';


export const menuData = {
    "weekend-trips": {
      title: "Weekend Trips",
      date: "March 3, 2025",
      description: `Short yet exciting getaways perfect for a quick break from daily life. Whether it's adventure, relaxation, or exploration, weekend trips offer the best experience.`,
      images: [
        "https://res.cloudinary.com/dwy4ywisc/image/upload/v1743538227/backpaking%20trips/mvhuwkm7nftboiqd78y2.jpg",
        "https://res.cloudinary.com/dwy4ywisc/image/upload/v1743538254/backpaking%20trips/mn37u6igjlgv2eg5juhm.jpg",
        "https://res.cloudinary.com/dwy4ywisc/image/upload/v1743538227/backpaking%20trips/mvhuwkm7nftboiqd78y2.jpg",
        "https://res.cloudinary.com/dwy4ywisc/image/upload/v1743538200/backpaking%20trips/miyj5vpdayjucymwwn1u.jpg",
      ],
      buttons: [
        {
          id: 1,
          title: "Itinerary",
          image: "https://example.com/icon-itinerary.png",
          action: "Download",
        },
        {
          id: 2,
          title: "Packing Guide",
          image: "https://example.com/icon-packing.png",
          action: "Download",
        },
      ],
    },
    "treks": {
      title: "Best Treks In India",
      date: "March 3, 2025",
      description: `Treks in India offer a mix of adventure, scenic beauty, and peace. From snow-covered trails to lush green forests, trekking destinations in India provide an unparalleled experience. Whether you're trekking to the spiritual heights of Kedarnath, crossing alpine meadows in Uttarakhand, or discovering frozen rivers in Ladakh, every step offers breathtaking views and deep self-reflection.

Each trail takes you through diverse cultures, ancient temples, remote hamlets, and wildlife-rich forests. It’s more than a physical journey—it’s a soulful escape into nature’s untouched wonders. Feel the adrenaline rush of steep climbs, the calm of silent valleys, and the reward of panoramic summit views. Whether you’re a first-timer or a seasoned trekker, India’s landscapes never fail to inspire.`,
      images: [
        "https://images.pexels.com/photos/12726408/pexels-photo-12726408.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/9963738/pexels-photo-9963738.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/18646438/pexels-photo-18646438/free-photo-of-the-kargyak-river-with-the-granite-mountain-peak-of-mount-gumbok-rangjon-on-the-darcha-padum-trekking-route-in-the-zanskar-valley-in-ladakh.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        "https://images.pexels.com/photos/5096811/pexels-photo-5096811.jpeg?auto=compress&cs=tinysrgb&w=600",
      ],
      buttons: [
        {
          id: 1,
          title: "Calendar",
          image: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740659522/icon/elgodrohtnasi9hlkdxz.png",
          action: "Download",
        },
        {
          id: 2,
          title: "Packing List",
          image: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740659692/icon/hqdy6ehndqvyswxr8lhy.png",
          action: "Download",
        },
      ],
    },
    "spiritual-trips": {
      title: "Spiritual Trips",
      date: "March 3, 2025",
      description: `Seek peace and spiritual awakening with journeys to sacred places in India. These trips offer a serene experience in some of the holiest locations across the country. Walk the ancient ghats of Varanasi, meditate in the Himalayan ashrams of Rishikesh, or witness the divine aarti ceremonies along the banks of the Ganga.

Spiritual trips are more than pilgrimages—they are inner journeys that quiet the mind and nourish the soul. Connect with centuries-old traditions, explore timeless temples carved into hills, and embrace the chants, rituals, and stories that echo through the air. Whether you travel solo or with family, these sacred escapes offer clarity, calm, and deep cultural immersion that stays with you long after you return.`,
      images: [
        Dham1,
        Dham2,
        Dham3,
        Dham4,
      ],
      buttons: [
        {
          id: 1,
          title: "Temple Guide",
          image: "https://example.com/icon-temple-guide.png",
          action: "Download",
        },
        {
          id: 2,
          title: "Travel Tips",
          image: "https://example.com/icon-travel-tips.png",
          action: "Download",
        },
      ],
    },
   
    "backpacking-trips": {
      title: "Backpacking Trips",
      date: "March 3, 2025",
      description: `Experience the thrill of budget-friendly backpacking trips, where every journey is a story, and every trail leads to unexpected adventure. Leave behind rigid plans and luxury hotels—embrace the freedom to explore remote villages, stay in cozy hostels, bond with strangers over bonfires, and hitchhike your way through breathtaking landscapes. 

      Meet people from around the world, learn local languages, share meals with mountain families, and live off a backpack packed with essentials. It’s not just about the places you visit—it’s about the raw, real-life experiences you gather along the way.
      
      Perfect for solo travelers, college groups, or digital nomads who seek more than sightseeing. These trips are spontaneous, immersive, and unforgettable.`,
      images: [
        backpackingHero,
        groupHiking,
        desertAdventure,
        mountainView,
      ],
      buttons: [
        {
          id: 1,
          title: "Budget Guide",
          image: "https://example.com/icon-budget.png",
          action: "Download",
        },
        {
          id: 2,
          title: "Packing List",
          image: "https://example.com/icon-backpack-list.png",
          action: "Download",
        },
      ],
    },
  };
  