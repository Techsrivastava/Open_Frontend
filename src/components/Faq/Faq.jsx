import { useState } from "react";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What kind of trips do you offer?",
      answer:
        "We offer everything from adventure treks and cultural tours to spiritual pilgrimages and family vacations. Whether it’s a short getaway to Dehradun or a multi-week exploration of Spiti Valley, we customize each trip to your preferences.",
    },
    {
      question: "Where are you based?",
      answer:
        "We’re proudly based in Uttarakhand and Himachal Pradesh, giving us deep local insight and access to the best experiences in these regions.",
    },
    {
      question: "Is it safe to travel with you?",
      answer:
        "Absolutely. Safety is our top priority. We work with experienced guides, ensure well-maintained transport, and follow strict safety protocols for all activities, from rafting to high-altitude treks.",
    },
    {
      question: "Can you arrange solo trips?",
      answer:
        "Yes! We love crafting solo adventures, whether you’re seeking solitude in the mountains or want to join a group of like-minded travelers. Just let us know what you’re looking for.",
    },
    {
      question: "What’s the best time to visit Uttarakhand and Himachal Pradesh?",
      answer:
        "It depends on your goal! Spring (March-May) and autumn (September-November) are great for trekking and sightseeing. Winter (December-February) is perfect for snow lovers, while summer (June-August) offers lush greenery and cooler hill escapes.",
    },
    {
      question: "Do you offer eco-friendly travel options?",
      answer:
        "Yes, we’re committed to sustainable travel. We provide eco-conscious itineraries, support local communities, and promote low-impact practices to keep the Himalayas pristine.",
    },
    {
      question: "How do I book a trip?",
      answer:
        "Reach out to us via our website or contact number, share your travel ideas, and we’ll craft a personalized plan. Once you’re happy with the itinerary, we’ll handle the rest!",
    },
  ];
  

  return (
    <div className=" md:max-w-5xl mx-auto flex flex-col gap-12 ">
     
      <ul className=" w-full md:w-2/3">
        {faqs.map((faq, index) => (
          <li key={index} className="text-left">
            <button
              className="relative flex gap-2 w-full py-5 text-base font-semibold text-left border-t md:text-lg border-base-content/10"
              onClick={() => toggleFAQ(index)}
              aria-expanded={openIndex === index}
            >
              <span className="flex-1 text-base-content">{faq.question}</span>
              <svg
                className={`flex-shrink-0 w-4 h-4 ml-auto fill-current transition-transform duration-200 ${
                  openIndex === index ? "rotate-45" : "rotate-0"
                }`}
                viewBox="0 0 16 16"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  y="7"
                  width="16"
                  height="2"
                  rx="1"
                  className="transform origin-center"
                ></rect>
                <rect
                  y="7"
                  width="16"
                  height="2"
                  rx="1"
                  className="transform origin-center rotate-90"
                ></rect>
              </svg>
            </button>
            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                openIndex === index ? "max-h-screen" : "max-h-0"
              }`}
            >
              <div className="pb-5 leading-relaxed">
                <div className="space-y-2 leading-relaxed">{faq.answer}</div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Faq;
