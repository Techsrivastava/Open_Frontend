import { useState } from 'react';
import { FaTimes, FaUser, FaPhone, FaEnvelope } from 'react-icons/fa';

const QueryForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    phone: '',
    email: '',
    message: '',
    tripType: '' // 🆕 added
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("https://openbacken-production.up.railway.app/api/leads/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Query Submitted Successfully!");
        console.log("Query Submitted:", data);
        onClose();
      } else {
        alert("❌ Error: " + data.message);
      }
    } catch (error) {
      console.error("Submission failed", error);
      alert("❌ Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = "w-full pl-9 pr-3 py-2.5 text-sm border border-gray-200 focus:border-[#0E2D33] focus:ring-0 bg-white rounded-lg transition-colors placeholder:text-gray-400";
  const iconClasses = "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm";

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-[2px] z-[998]"
          onClick={onClose}
        />
      )}
      
      <div 
        className={`fixed top-0 right-0 h-screen w-[320px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-[999] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          <button 
            onClick={onClose}
            className={`absolute -left-12 top-20 bg-white text-gray-600 p-3 rounded-l-lg shadow-lg hover:bg-gray-50 transition-opacity duration-300 ${
              isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <FaTimes className="text-xl" />
          </button>

          <div className="bg-gradient-to-r from-[#0E2D33] to-[#ff7a2d] p-6 rounded-bl-3xl">
            <h2 className="text-2xl font-bold text-white mb-1">Plan Your Trip</h2>
            <p className="text-white/90 text-sm">Fill in the details below</p>
          </div>

          <div className="flex-1 p-6 space-y-4 overflow-y-auto bg-gray-50">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <FaUser className={iconClasses} />
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className={inputClasses}
                />
              </div>

              <div className="relative">
                <FaPhone className={iconClasses} />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className={inputClasses}
                />
              </div>

              <div className="relative">
                <FaEnvelope className={iconClasses} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className={inputClasses}
                />
              </div>

              {/* 🆕 Dropdown Field */}
              <div className="relative">
                <select
                  name="tripType"
                  value={formData.tripType}
                  onChange={handleChange}
                  required
                  className="w-full p-3 text-sm border border-gray-200 focus:border-[#0E2D33] focus:ring-0 bg-white rounded-lg"
                >
                  <option value="">Select Trip Type</option>
                  <option value="trek">Trek&apos;s</option>
                  <option value="chardham">Char Dham Yatra</option>
                  <option value="other">Any Other Trip</option>
                </select>
              </div>

              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="If you want custom packages, message me"
                  className="w-full p-3 text-sm border border-gray-200 focus:border-[#0E2D33] focus:ring-0 bg-white rounded-lg min-h-[80px] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-gradient-to-r from-[#0E2D33] to-[#ff7a2d] text-white py-3 rounded-lg text-sm font-semibold transition-all duration-300 shadow-md ${
                  isSubmitting
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:from-[#ff7a2d] hover:to-[#0E2D33] hover:shadow-lg'
                }`}
              >
                {isSubmitting ? "Sending..." : "Send Query"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default QueryForm;
