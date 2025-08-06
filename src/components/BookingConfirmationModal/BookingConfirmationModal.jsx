import React, { useState } from 'react';
import { toast } from 'react-toastify';
import Price from "../Price";

const BookingConfirmationModal = ({ isOpen, onClose, bookingData, packageData, onConfirm }) => {
  const [formData, setFormData] = useState({
    fullName: bookingData?.user?.name || '',
    email: bookingData?.user?.email || '',
    phone: '',
    address: '',
    emergencyContact: '',
    emergencyName: '',
    specialRequirements: '',
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await onConfirm({
        ...bookingData,
        customerDetails: formData
      });
      onClose();
    } catch (error) {
      toast.error('Failed to confirm booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center z-[99999] justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Confirm Your Booking</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
              disabled={loading}
            >
              ✕
            </button>
          </div>

          {/* Booking Summary */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold mb-3">Booking Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600">Package</p>
                <p className="font-medium">{packageData.name}</p>
              </div>
              <div>
                <p className="text-gray-600">Dates</p>
                <p className="font-medium">
                  {new Date(bookingData.selectedBatch.startDate).toLocaleDateString()} - 
                  {new Date(bookingData.selectedBatch.endDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Number of Seats</p>
                <p className="font-medium">{bookingData.numberOfSeats}</p>
              </div>
              <div>
                <p className="text-gray-600">Payment Type</p>
                <p className="font-medium capitalize">{bookingData.paymentType}</p>
              </div>
            </div>

            {/* Price Details */}
            <div className="mt-4 pt-4 border-t">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Package Price</span>
                  <span><Price amountINR={bookingData.subtotal} /></span>
                </div>
                {bookingData.selectedAddons.length > 0 && (
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Selected Add-ons:</p>
                    {bookingData.selectedAddons.map((addon) => (
                      <div key={addon._id} className="flex justify-between text-sm pl-4">
                        <span>{addon.name}</span>
                        <span><Price amountINR={(addon.price * bookingData.numberOfSeats)} /></span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex justify-between">
                  <span>GST (5%)</span>
                  <span><Price amountINR={bookingData.gst} /></span>
                </div>
                <div className="flex justify-between font-bold pt-2 border-t">
                  <span>Total Amount</span>
                  <span><Price amountINR={bookingData.total} /></span>
                </div>
                {bookingData.paymentType === 'advance' && (
                  <div className="flex justify-between text-[#0E2D33] font-medium">
                    <span>Payable Now (Advance)</span>
                    <span><Price amountINR={bookingData.payableAmount} /></span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Personal Information Form */}
          <form onSubmit={handleSubmit}>
            <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-[#0E2D33]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-[#0E2D33]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-[#0E2D33]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-[#0E2D33]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Emergency Contact
                </label>
                <input
                  type="tel"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-[#0E2D33]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Emergency Contact Name
                </label>
                <input
                  type="text"
                  name="emergencyName"
                  value={formData.emergencyName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-[#0E2D33]"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Special Requirements
              </label>
              <textarea
                name="specialRequirements"
                value={formData.specialRequirements}
                onChange={handleInputChange}
                rows="3"
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-[#0E2D33]"
                placeholder="Any dietary restrictions, medical conditions, or special requests..."
              />
            </div>

            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border rounded-md hover:bg-gray-50"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={loading}
                className="px-6 py-2 bg-[#0E2D33] text-white rounded-md hover:bg-[#FF8744] transition disabled:opacity-50 flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
                    <span>Confirming...</span>
                  </>
                ) : (
                  "Confirm Booking"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmationModal; 