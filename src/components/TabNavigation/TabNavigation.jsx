import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';

const TabNavigation = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [activeFAQ, setActiveFAQ] = useState(null);

  // Itinerary Data
  const itinerary = [
    {
      day: 'Day 1',
      title: 'Arrival at Base Camp',
      description: 'Arrive at Manali and transfer to the base camp. Acclimatize and prepare for the trek.'
    },
    {
      day: 'Day 2',
      title: 'Trek to Bhrigu Lake',
      description: 'Begin the trek through scenic meadows and dense forests. Reach Bhrigu Lake and enjoy panoramic views.'
    },
    {
      day: 'Day 3',
      title: 'Return to Base Camp',
      description: 'Descend back to the base camp and celebrate the successful completion of the trek.'
    }
  ];

  // FAQ Data
  const faq = [
    {
      question: 'What is the best time to visit Bhrigu Lake?',
      answer: 'The best time to visit Bhrigu Lake is from mid-May to October. During this period, the weather is pleasant, and the trekking routes are open.'
    },
    {
      question: 'How difficult is the Bhrigu Lake Trek?',
      answer: 'The Bhrigu Lake Trek is considered a moderate-level trek. It is suitable for beginners with good physical fitness.'
    },
    {
      question: 'What should I pack for the trek?',
      answer: 'You should carry warm clothing, trekking shoes, a water bottle, personal medication, and essentials like a flashlight and sunscreen.'
    }
  ];

  // Tabs Array
  const tabs = [
    { 
      title: 'Overview', 
      content: 'Discover the breathtaking Bhrigu Lake Trek nestled in the Himalayas. Perfect for nature lovers and adventure seekers, this trek offers stunning views of snow-capped peaks and lush meadows.' 
    },
    { 
      title: 'Itinerary', 
      content: 
        itinerary.map((item, index) => (
          <div key={index} className="mb-4">
            <h3 className="text-lg font-bold">{item.day}: {item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))
    },
    { 
      title: 'Trek Map', 
      content: 
        <img 
          src="https://via.placeholder.com/600x400?text=Trek+Map" 
          alt="Trek Map" 
          className="rounded-xl shadow-md"
        />
    },
    { 
      title: 'Gallery', 
      content: 
        <div className="grid grid-cols-2 gap-4">
          <img src="https://via.placeholder.com/200?text=Scenery+1" alt="Scenery 1" className="rounded-xl" />
          <img src="https://via.placeholder.com/200?text=Scenery+2" alt="Scenery 2" className="rounded-xl" />
          <img src="https://via.placeholder.com/200?text=Camp+1" alt="Camp 1" className="rounded-xl" />
          <img src="https://via.placeholder.com/200?text=Summit+View" alt="Summit View" className="rounded-xl" />
        </div>
    },
    { 
      title: 'Inclusions & Exclusions', 
      content: 
        <>
          <h3 className="font-semibold">Inclusions:</h3>
          <ul className="list-disc ml-5">
            <li>Accommodation in tents</li>
            <li>All meals during the trek</li>
            <li>Experienced trek guides</li>
          </ul>
          <h3 className="font-semibold mt-2">Exclusions:</h3>
          <ul className="list-disc ml-5">
            <li>Travel insurance</li>
            <li>Personal expenses</li>
            <li>Transport to base camp</li>
          </ul>
        </>
    },
    { 
      title: 'FAQ', 
      content: 
        faq.map((item, index) => (
          <div 
            key={index} 
            className="mb-4 border-b border-gray-300 pb-2"
          >
            <button 
              onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
              className="w-full text-left flex justify-between items-center"
            >
              <span className="font-semibold">{item.question}</span>
              {activeFAQ === index ? <ChevronUp /> : <ChevronDown />}
            </button>
            {activeFAQ === index && (
              <p className="mt-2 text-gray-600 transition-all duration-300">
                {item.answer}
              </p>
            )}
          </div>
        ))
    }
  ];

  const scrollContainer = useRef(null);

  const scrollLeft = () => {
    scrollContainer.current.scrollBy({
      left: -150,
      behavior: 'smooth'
    });
  };

  const scrollRight = () => {
    scrollContainer.current.scrollBy({
      left: 150,
      behavior: 'smooth'
    });
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <div className="relative overflow-hidden">
        <div className="flex items-center justify-start overflow-x-auto px-12 whitespace-nowrap p-5 gap-3 scrollbar-hide" ref={scrollContainer}>
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`p-4 py-2 text-white rounded-md transition-transform transform hover:scale-105 
                ${activeTab === index ? 'bg-[#0E2D33] font-semibold' : 'bg-[#0E2D33]'}`}
            >
              {tab.title}
            </button>
          ))}
        </div>

        {/* Scroll Buttons */}
        <button 
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-[#0E2D33] text-white rounded-full p-3 shadow-lg"
          onClick={scrollLeft}
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-[#0E2D33] text-white rounded-full p-3 shadow-lg"
          onClick={scrollRight}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="mt-4 bg-white rounded-2xl p-4 shadow-lg transition-transform transform hover:scale-105">
        <h2 className="text-xl font-semibold mb-2">{tabs[activeTab].title}</h2>
        <hr className="mb-2" />
        <div>{tabs[activeTab].content}</div>
      </div>
    </div>
  );
};

export default TabNavigation;
