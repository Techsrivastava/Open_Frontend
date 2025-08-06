import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaCheckCircle, FaHome, FaUser } from 'react-icons/fa';

const BookingSuccessPage = () => {
  const location = useLocation();
  const { bookingDetails, emailSent } = location.state || {};

  if (!bookingDetails) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Invalid Booking</h2>
          <Link to="/" className="text-[#0E2D33] hover:underline">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <FaCheckCircle className="mx-auto h-16 w-16 text-green-500" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Booking Confirmed!
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Thank you for choosing Open Door Expeditions. Your booking has been confirmed.
          </p>
        </div>

        {/* Booking Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Package Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600">Package Name</p>
              <p className="font-medium">{bookingDetails.packageDetails.packageName}</p>
            </div>
            <div>
              <p className="text-gray-600">Duration</p>
              <p className="font-medium">{bookingDetails.packageDetails.duration}</p>
            </div>
            <div>
              <p className="text-gray-600">Destination</p>
              <p className="font-medium">{bookingDetails.packageDetails.destination}</p>
            </div>
            <div>
              <p className="text-gray-600">Package Type</p>
              <p className="font-medium">{bookingDetails.packageDetails.packageType}</p>
            </div>
          </div>
        </div>

        {/* Batch Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Batch Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600">Start Date</p>
              <p className="font-medium">{new Date(bookingDetails.batchDetails.startDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-gray-600">End Date</p>
              <p className="font-medium">{new Date(bookingDetails.batchDetails.endDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-gray-600">Number of Seats</p>
              <p className="font-medium">{bookingDetails.bookingInfo.numberOfSeats}</p>
            </div>
          </div>
        </div>

        {/* Payment Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Payment Details</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{bookingDetails.bookingInfo.subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span>GST (5%)</span>
              <span>₹{bookingDetails.bookingInfo.gst.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span>Total Amount</span>
              <span>₹{bookingDetails.bookingInfo.total.toLocaleString('en-IN')}</span>
            </div>
            {bookingDetails.bookingInfo.paymentType === 'advance' && (
              <>
                <div className="flex justify-between text-[#0E2D33]">
                  <span>Advance Payment</span>
                  <span>₹{bookingDetails.bookingInfo.payableAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Remaining Amount</span>
                  <span>₹{bookingDetails.bookingInfo.remainingAmount.toLocaleString('en-IN')}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">What's Next?</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-[#0E2D33] text-white">
                  1
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Booking Confirmation</p>
                <p className="text-sm text-gray-500">
                  {emailSent ? 
                    "We've sent you a confirmation email with your booking details." :
                    "Your booking details have been saved and our team will contact you shortly."}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-[#0E2D33] text-white">
                  2
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Team Contact</p>
                <p className="text-sm text-gray-500">
                  Our team will contact you within 24 hours to discuss payment and trip details.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-[#0E2D33] text-white">
                  3
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Get Ready!</p>
                <p className="text-sm text-gray-500">
                  Start preparing for your adventure. We'll send you a detailed itinerary and packing list.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-[#0E2D33] hover:bg-[#FF8744]"
          >
            <FaHome className="mr-2" />
            Back to Home
          </Link>
          <Link
            to="/profile"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <FaUser className="mr-2" />
            View My Bookings
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccessPage;