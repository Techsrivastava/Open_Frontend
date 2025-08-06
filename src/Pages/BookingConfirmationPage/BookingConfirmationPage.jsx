import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const BookingConfirmationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    emergencyContact: '',
    emergencyName: '',
    specialRequirements: '',
  });

  const bookingData = location.state?.bookingData;
  const packageData = location.state?.packageData;

  useEffect(() => {
    if (!bookingData || !packageData) {
      toast.error('Invalid booking data');
      navigate('/');
      return;
    }
    console.log('Package Data:', packageData);
    console.log('Booking Data:', bookingData);
  }, [bookingData, packageData, navigate]);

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
      // Create complete booking details object
      const completeBookingDetails = {
        // Package Details
        packageDetails: {
          packageId: packageData._id,
          packageName: packageData.name,
          packageType: packageData.packageType,
          duration: packageData.duration,
          destination: packageData.destination,
          originalPrice: packageData.originalPrice,
          offerPrice: packageData.offerPrice
        },
        
        // Batch Details
        batchDetails: {
          batchId: bookingData.selectedBatch._id,
          startDate: bookingData.selectedBatch.startDate,
          endDate: bookingData.selectedBatch.endDate,
          availability: bookingData.selectedBatch.availability
        },
        
        // Booking Details
        bookingInfo: {
          numberOfSeats: bookingData.numberOfSeats,
          paymentType: bookingData.paymentType,
          subtotal: bookingData.subtotal,
          gst: bookingData.gst,
          total: bookingData.total,
          payableAmount: bookingData.payableAmount,
          remainingAmount: bookingData.paymentType === 'advance' ? 
            (bookingData.total - bookingData.payableAmount) : 0
        },
        
        // Selected Add-ons
        addons: bookingData.selectedAddons.length > 0 ? 
          packageData.additionalServices
            .filter(addon => bookingData.selectedAddons.includes(addon.id))
            .map(addon => ({
              id: addon.id,
              name: addon.name,
              price: addon.price
            })) : [],
        
        // Customer Details
        customerDetails: {
          userId: user?._id,
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          emergencyContact: formData.emergencyContact,
          emergencyName: formData.emergencyName,
          specialRequirements: formData.specialRequirements
        },
        
        // Booking Metadata
        metadata: {
          bookingDate: new Date().toISOString(),
          status: 'pending',
          source: 'website'
        }
      };

      // Store booking data in localStorage
      const existingBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
      existingBookings.push(completeBookingDetails);
      localStorage.setItem('userBookings', JSON.stringify(existingBookings));

      // Show success message
      toast.success('Booking confirmed! We will contact you shortly.');

      // Navigate to success page with booking details
      navigate('/booking-success', { 
        state: { 
          bookingDetails: completeBookingDetails,
          emailSent: false
        }
      });
    } catch (error) {
      console.error('Error processing booking:', error);
      toast.error('Failed to process booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!bookingData || !packageData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Link to="/" className="text-[#0E2D33] hover:underline">
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Booking Confirmation</h1>

        {/* Booking Summary */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Booking Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600">Package Name</p>
              <p className="font-medium">{packageData.name}</p>
            </div>
            <div>
              <p className="text-gray-600">Selected Batch</p>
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
        </div>

        {/* Payment Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Payment Details</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Package Price</span>
              <span>₹{bookingData.subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span>GST (5%)</span>
              <span>₹{bookingData.gst.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>Total Amount</span>
              <span>₹{bookingData.total.toLocaleString('en-IN')}</span>
            </div>
            {bookingData.paymentType === 'advance' && (
              <>
                <div className="flex justify-between text-[#0E2D33]">
                  <span>Advance Payment</span>
                  <span>₹{bookingData.payableAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Remaining Amount</span>
                  <span>₹{(bookingData.total - bookingData.payableAmount).toLocaleString('en-IN')}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact</label>
              <input
                type="tel"
                name="emergencyContact"
                value={formData.emergencyContact}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact Name</label>
              <input
                type="text"
                name="emergencyName"
                value={formData.emergencyName}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Special Requirements</label>
            <textarea
              name="specialRequirements"
              value={formData.specialRequirements}
              onChange={handleInputChange}
              rows="3"
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>

          <div className="mt-6">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0E2D33] text-white py-3 rounded-md hover:bg-[#FF8744] transition disabled:opacity-50"
            >
              {loading ? 'Confirming Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingConfirmationPage; 