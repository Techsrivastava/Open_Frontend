
import { useNavigate } from "react-router-dom"

const BookingSuccessModal = ({ booking, onClose }) => {
  const navigate = useNavigate()

  const handleViewBookings = () => {
    navigate("/profile")
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-lg">
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-center">Booking Confirmed!</h2>
          <p className="text-gray-600 text-center mt-2">
            Your booking has been successfully confirmed. Our team will contact you soon.
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Booking ID:</span>
              <span className="font-medium">{booking?.bookingId || "BOOK-" + Date.now()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Package:</span>
              <span className="font-medium">{booking?.packageName}</span>
            </div>
            <div className="flex justify-between">
  <span className="text-gray-600">Travel Date:</span>
  <span className="font-medium">
    {booking?.travelDate
      ? new Date(booking.travelDate).toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" })
      : "Not Available"}
  </span>
</div>

            <div className="flex justify-between">
              <span className="text-gray-600">Amount Paid:</span>
              <span className="font-medium text-[#0E2D33]">₹{booking?.amountPaid}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50">
            Close
          </button>
          <button
            onClick={handleViewBookings}
            className="flex-1 py-3 px-4 bg-[#0E2D33] text-white rounded-lg hover:bg-[#FF8744] transition"
          >
            View Bookings
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookingSuccessModal

