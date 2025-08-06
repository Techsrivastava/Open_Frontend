import { useState } from "react";
import Faq from "../Faq/Faq";

const TabSection = () => {
  const [activeTab, setActiveTab] = useState("whyus");

  const tabs = [
    { id: "whyus", label: "Why us" },
    { id: "services", label: "Our Services" },
    { id: "story", label: "Our Story" },
    { id: "faqs", label: "FAQ" },
  ];

  const tabContent = {
    whyus: (
      <>
        <p>
          At <strong>Open Door Expeditions</strong>, powered by <strong>Scenic Gateways Adventure Pvt. Ltd.</strong>, we take you deeper into the heart of the Himalayas through our{" "}
          <strong>local expertise, customized journeys, and authentic offbeat experiences.</strong>
        </p>
        <ul className="list-disc ml-5 mt-3 space-y-2">
          <li><strong>Insider Knowledge:</strong> Explore hidden villages, secret trails, and seasonal wonders only locals know.</li>
          <li><strong>Tailored Journeys:</strong> Whether it's adventure, spirituality, or relaxation—we design it just for you.</li>
          <li><strong>Comfort & Quality:</strong> Enjoy handpicked accommodations, professional guides, and eco-conscious travel options.</li>
          <li><strong>Beyond the Usual:</strong> Discover lesser-known gems like Kanatal, Lahaul, and Tabo.</li>
          <li><strong>Driven by Passion:</strong> Our love for the mountains translates into unforgettable Himalayan experiences.</li>
        </ul>
      </>
    ),
    
    services: (
      <>
        <p>
          We provide **customized travel experiences** across Uttarakhand & Himachal Pradesh. Here's what we offer:
        </p>
        <ul className="list-disc ml-5 mt-3 space-y-2">
          <li><strong>Customized Tour Packages:</strong> Tailored trips from treks to spiritual journeys.</li>
          <li><strong>Adventure Activities:</strong> Paragliding, rafting, skiing & more.</li>
          <li><strong>Accommodation Booking:</strong> Resorts, homestays, and eco-lodges.</li>
          <li><strong>Guided Cultural Tours:</strong> Explore heritage sites, festivals & local traditions.</li>
          <li><strong>Hassle-Free Transport:</strong> Private cabs, shared jeeps & guided rides.</li>
        </ul>
      </>
    ),
    story: (
      <>
        <p>
          <strong>Open Door Expeditions</strong>, powered by <strong>Scenic Gateways Adventure Pvt. Ltd.</strong>, was founded by passionate explorers with a dream to showcase the
          <strong> raw beauty and cultural soul of the Himalayas</strong>.
        </p>
        <ul className="list-disc ml-5 mt-3 space-y-2">
          <li><strong>Our Beginning:</strong> A small team of trekkers, storytellers, and nature lovers with a shared vision.</li>
          <li><strong>Our Mission:</strong> To bridge the gap between adventure, authenticity, and accessibility for every traveler.</li>
          <li><strong>Our Growth:</strong> From a grassroots initiative to a trusted name in curated Himalayan journeys.</li>
        </ul>
      </>
    ),
    
    faqs: <Faq />,
  };

  return (
    <div className="px-4 py-8 md:px-8 lg:px-24 md:py-10 relative">
      <div className="md:flex rounded-lg relative overflow-hidden">
        {/* Mobile View - Two Columns */}
        <ul className="grid grid-cols-2 gap-4 md:hidden mb-6 w-full">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <button
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center justify-center text-center text-[1.2rem] w-full px-4 py-2 rounded-lg transition-all duration-300 font-bold shadow-lg 
                  ${activeTab === tab.id ? "bg-[#0E2D33] text-white" : "bg-transparent text-[#0E2D33] hover:bg-[#0E2D33] hover:text-white"}`}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop View */}
        <ul className="hidden md:flex md:flex-col md:space-y-4 text-sm font-medium mb-6 md:w-1/4 w-full">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <button 
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center justify-center text-center md:text-[1.1rem] lg:text-[1.3rem] md:gap-5 w-[80px] h-[35px] md:px-4 md:py-3 rounded-lg w-full transition-all duration-300 font-bold shadow-lg md:h-[3.5rem] md:w-[12rem] lg:h-[4.5rem] lg:w-[16rem] 
                  ${activeTab === tab.id ? "bg-[#0E2D33] text-white" : "bg-transparent text-[#0E2D33] hover:bg-[#0E2D33] hover:text-black"}`}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="text-black rounded-lg w-full md:w-3/4 md:ml-4 pt-[0.1em]">
          <h3 className="text-[2rem] md:text-[2.5rem] lg:text-[4rem] font-bold mb-4">{tabs.find((tab) => tab.id === activeTab)?.label}</h3>
          <div className="leading-relaxed">{tabContent[activeTab]}</div>
        </div>
      </div>
    </div>
  );
};

export default TabSection;
