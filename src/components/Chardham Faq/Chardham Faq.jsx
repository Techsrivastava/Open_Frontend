import { useState } from "react";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "What is the best time to visit Chardham?",
    answer: "The best time to visit Chardham Yatra is from May to October, avoiding the monsoon months due to landslides."
  },
  {
    question: "How many days are required for Chardham Yatra?",
    answer: "Typically, the Chardham Yatra takes around 10-12 days to cover all four shrines."
  },
  {
    question: "Is any medical certificate required for the yatra?",
    answer: "Yes, a medical certificate is recommended, especially for Kedarnath, as it involves high-altitude trekking."
  },
  {
    question: "Are helicopter services available for Chardham Yatra?",
    answer: "Yes, helicopter services are available for Kedarnath and Badrinath to make the journey easier."
  }
];

export default function CharDhamFAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-10 px-5 max-w-3xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <motion.div 
            key={index} 
            className="border rounded-2xl shadow-lg overflow-hidden bg-white p-4"
            whileHover={{ scale: 1.02 }}
          >
            <button
              className="w-full text-left font-semibold text-lg flex justify-between items-center"
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
              <span>{openIndex === index ? "▲" : "▼"}</span>
            </button>
            {openIndex === index && (
              <motion.p 
                className="mt-2 text-gray-600" 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {faq.answer}
              </motion.p>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
