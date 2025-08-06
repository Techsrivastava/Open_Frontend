"use client"

import { useState, useEffect } from "react"
import { useNavigate, useParams, useLocation } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import { toast } from "react-toastify"
import axios from "axios"
import BookingSuccessModal from "./booking-success-modal"
import Price from "../../Price";

const BookingComponent = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()

  const [packageData, setPackageData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedBatch, setSelectedBatch] = useState(null)
  const [numberOfSeats, setNumberOfSeats] = useState(1)
  const [paymentType, setPaymentType] = useState("advance")
  const [couponCode, setCouponCode] = useState("")
  const [multipleSelection, setMultipleSelection] = useState(true)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [bookingData, setBookingData] = useState(null)
  const [processingPayment, setProcessingPayment] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [successBooking, setSuccessBooking] = useState(null)
  const [selectedAddons, setSelectedAddons] = useState([]);

  const initializePackageData = (data) => {
    // Remove commas and convert to number for price fields
    const cleanPrice = (price) => Number(String(price).replace(/,/g, "")) || 0

    return {
      ...data,
      offerPrice: cleanPrice(data.offerPrice),
      originalPrice: cleanPrice(data.originalPrice),
      advancePayment: cleanPrice(data.advancePayment),
      additionalServices:
        data.additionalServices?.map((service) => ({
          ...service,
          price: cleanPrice(service.price),
        })) || [],
      batchDates:
        data.batchDates?.map((batch) => ({
          ...batch,
          price: cleanPrice(batch.price),
        })) || [],
    }
  }

  useEffect(() => {
    const fetchPackageData = async () => {
      if (!id) {
        toast.error("Invalid package ID")
        navigate("/packages")
        return
      }

      try {
        setLoading(true)
        const response = await axios.get(`https://openbacken-production.up.railway.app/api/packages/${id}`)

        if (response.data && response.data.data) {
          const initializedData = initializePackageData(response.data.data)
          setPackageData(initializedData)

          // Set selected batch if coming from package details
          if (location.state?.selectedDate) {
            const matchingBatch = initializedData.batchDates?.find(
              (batch) => new Date(batch.startDate).toLocaleDateString() === location.state.selectedDate,
            )
            if (matchingBatch) {
              setSelectedBatch(matchingBatch)
            }
          }
        } else {
          throw new Error("Package not found")
        }
      } catch (err) {
        console.error("Error fetching package:", err)
        toast.error(err.message || "Failed to load package details")
        navigate("/packages")
      } finally {
        setLoading(false)
      }
    }

    // Initialize from location state or fetch
    if (location.state?.packageData) {
      const initializedData = initializePackageData(location.state.packageData)
      setPackageData(initializedData)
      setSelectedBatch(location.state.selectedDate || null)
      setLoading(false)
    } else {
      fetchPackageData()
    }
  }, [id, navigate, location.state])

  // const handleAddonSelect = (addon) => {
  //   if (multipleSelection) {
  //     // Multiple selection mode
  //     setSelectedAddons((prev) =>
  //       prev.includes(addon.id) ? prev.filter((id) => id !== addon.id) : [...prev, addon.id],
  //     )
  //   } else {
  //     // Single selection mode
  //     setSelectedAddons((prev) => (prev.includes(addon.id) ? [] : [addon.id]))
  //   }
  // }

  const handleAddonChange = (addonName) => {
    setSelectedAddons((prevSelected) => {
      if (prevSelected.includes(addonName)) {
        return prevSelected.filter((name) => name !== addonName);
      } else {
        return [...prevSelected, addonName];
      }
    });
  };
  
  

  const calculateSubtotal = () => {
    if (!packageData?.offerPrice) return 0

    const basePrice = packageData.offerPrice
    const seats = Number.parseInt(numberOfSeats) || 1
    let total = basePrice * seats

    // Add selected addons costs
    selectedAddons.forEach((addonId) => {
      const addon = packageData.additionalServices?.find((service) => service.id === addonId)
      if (addon?.price) {
        total += addon.price * seats
      }
    })

    return total
  }

  const calculateGST = () => {
    const subtotal = calculateSubtotal()
    return Math.round(subtotal * 0.05) // 5% GST, rounded to nearest integer
  }

  const calculateTotal = () => {
    const subtotal = calculateSubtotal()
    const gst = calculateGST()
    return subtotal + gst
  }

  const calculatePayableAmount = () => {
    if (paymentType === "advance") {
      const advanceAmount = Number.parseFloat(packageData?.advancePayment) || 0
      return advanceAmount * (Number.parseInt(numberOfSeats) || 1)
    }
    return calculateTotal()
  }

  const calculateRemainingAmount = () => {
    if (paymentType === "advance") {
      const total = calculateTotal()
      const payable = calculatePayableAmount()
      return total - payable
    }
    return 0
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  const validateBooking = () => {
    if (!selectedBatch) {
      toast.error("Please select a batch date")
      return false
    }
    if (!user) {
      toast.error("Please login to complete your booking")
      navigate("/login")
      return false
    }
    return true
  }

  const handleBooking = async () => {
    if (!validateBooking()) return

    try {
      const data = {
        customer: user._id, // Changed from userId to customer to match backend
        package: id, // Changed from packageId to package to match backend
        travelDate: selectedBatch.startDate,
        amount: calculateTotal(),
        participants: numberOfSeats,
        bookedBy: "Self", // Changed from "self" to "Self" to match backend validation
      }

      setBookingData(data)
      setShowPaymentModal(true)
    } catch (error) {
      console.error("Booking preparation error:", error)
      toast.error("Failed to prepare booking. Please try again.")
    }
  }

  const processPayment = async () => {
    if (!bookingData) return

    try {
      setProcessingPayment(true)

      console.log("Sending booking data:", bookingData)
      const response = await axios.post("https://openbacken-production.up.railway.app/api/bookings/create", bookingData)

      if (response.data.success) {
        setShowPaymentModal(false)
        toast.success("Booking confirmed! ✅")

        // Show your custom success modal
        setSuccessBooking({
          bookingId: response.data.bookingId, // Assuming backend returns this
          packageName: response.data.packageName || "Trip Package",
          travelDate: response.data.data.travelDate,
          amountPaid: bookingData.amount,
        })
        setShowSuccessModal(true) // ✅ Fix applied
        setBookingData(null) // Clear booking data after success

        console.log("Booking success response:", response.data)
        // Show success modal
      } else {
        throw new Error(response.data.message || "Booking failed")
      }
    } catch (error) {
      console.error("Booking error:", error)
      toast.error(error.response?.data?.message || "Booking failed! ❌ Try again.")
    } finally {
      setProcessingPayment(false)
    }
  }

  const closePaymentModal = () => {
    setShowPaymentModal(false)
    setBookingData(null)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#0E2D33]"></div>
      </div>
    )
  }

  if (!packageData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="text-red-500 text-xl mb-4">Package not found</div>
        <button
          onClick={() => navigate("/packages")}
          className="px-4 py-2 bg-[#0E2D33] text-white rounded-md hover:bg-[#FF8744] transition"
        >
          Back to Packages
        </button>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4">
      {/* Success Modal */}
      {showSuccessModal && successBooking && (
        <BookingSuccessModal booking={successBooking} onClose={() => setShowSuccessModal(false)} />
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Complete Your Payment</h2>
            <div className="mb-6">
              <p className="text-gray-600 mb-2">Package: {packageData.name}</p>
              <p className="text-gray-600 mb-2">Travel Date: {formatDate(selectedBatch.startDate)}</p>
              <p className="text-gray-600 mb-2">Participants: {numberOfSeats}</p>
              <div className="border-t border-gray-200 my-4 pt-4">
                <div className="flex justify-between font-semibold">
                  <span>Amount to Pay:</span>
                  <span className="text-[#0E2D33]">₹{calculatePayableAmount().toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <h3 className="font-semibold mb-2">Payment Methods</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input type="radio" id="upi" name="payment" className="mr-2" defaultChecked />
                  <label htmlFor="upi">UPI Payment</label>
                </div>
                <div className="flex items-center">
                  <input type="radio" id="card" name="payment" className="mr-2" />
                  <label htmlFor="card">Credit/Debit Card</label>
                </div>
                <div className="flex items-center">
                  <input type="radio" id="netbanking" name="payment" className="mr-2" />
                  <label htmlFor="netbanking">Net Banking</label>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={closePaymentModal}
                className="flex-1 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50"
                disabled={processingPayment}
              >
                Cancel
              </button>
              <button
                onClick={processPayment}
                className="flex-1 py-3 px-4 bg-[#0E2D33] text-white rounded-lg hover:bg-[#FF8744] transition"
                disabled={processingPayment}
              >
                {processingPayment ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  "Pay Now"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="md:col-span-2">
          {/* Package Details */}
          <div className="bg-white rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">Package Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600">Package Name</p>
                <p className="font-medium">{packageData?.name}</p>
              </div>
              <div>
                <p className="text-gray-600">Duration</p>
                <p className="font-medium">{packageData?.duration}</p>
              </div>
              <div>
                <p className="text-gray-600">Price per person</p>
                <p className="font-medium">₹{packageData?.offerPrice?.toLocaleString("en-IN")}</p>
              </div>
              <div>
                <p className="text-gray-600">Advance Payment</p>
                <p className="font-medium">₹{packageData?.advancePayment?.toLocaleString("en-IN")}</p>
              </div>
            </div>
          </div>

          {/* Select Batch */}
          <div className="mb-6">
            <h2 className="text-2xl font-semibold mb-4">Select Batch</h2>
            <div className="space-y-3">
              {packageData.batchDates?.map((batch, index) => {
                const startDate = new Date(batch.startDate)
                const endDate = new Date(batch.endDate)
                const isAvailable = batch.availability > 0
                const isPastDate = startDate < new Date()

                return (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-4 bg-white rounded-lg border 
                      ${isPastDate ? "opacity-50 cursor-not-allowed" : "hover:border-[#0E2D33] cursor-pointer"}
                      ${selectedBatch?.startDate === batch.startDate ? "border-[#0E2D33] bg-orange-50" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedBatch?.startDate === batch.startDate}
                        onChange={() => !isPastDate && setSelectedBatch(batch)}
                        disabled={isPastDate}
                        className="w-5 h-5"
                      />
                      <div>
                        <span className="text-lg">
                          {formatDate(startDate)} To {formatDate(endDate)}
                        </span>
                        {batch.seats && (
                          <p className="text-sm text-gray-500">
                            {batch.seats - (batch.availability || 0)}/{batch.seats} seats booked
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className={`flex items-center gap-1 ${isAvailable ? "text-green-600" : "text-red-600"}`}>
                        {isPastDate ? "Expired" : isAvailable ? "Available" : "Full"}
                        <span
                          className={`w-2 h-2 ${isPastDate ? "bg-gray-400" : isAvailable ? "bg-green-600" : "bg-red-600"} rounded-full`}
                        ></span>
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Add-ons */}
          {packageData.additionalServices && packageData.additionalServices.length > 0 && (
  <div className="bg-white shadow-lg rounded-xl p-4 space-y-4">
    <h3 className="text-2xl font-semibold mb-2">Add-ons</h3>
    
    <ul className="space-y-2">
      {packageData.additionalServices.map((addon) => (
        <li key={addon.name} className="flex justify-between items-center">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={selectedAddons.includes(addon.name)}
              onChange={() => handleAddonChange(addon.name)}
              className="w-5 h-5 accent-[#0E2D33]"
            />
            <span className="text-md font-semibold text-gray-800">{addon.name}</span>
          </label>
          <span className="text-md text-gray-700">₹{addon.price}</span>
        </li>
      ))}
    </ul>
  </div>
)}





        </div>

        {/* Right Column */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg p-6 sticky top-6">
            {/* Number of Seats */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Number of Seats</h2>
              <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
                <button
                  onClick={() => setNumberOfSeats((prev) => Math.max(1, prev - 1))}
                  className="w-12 h-12 rounded-lg bg-[#0E2D33] text-white flex items-center justify-center text-2xl"
                >
                  -
                </button>
                <span className="text-2xl font-medium">{numberOfSeats}</span>
                <button
                  onClick={() => setNumberOfSeats((prev) => prev + 1)}
                  className="w-12 h-12 rounded-lg bg-[#0E2D33] text-white flex items-center justify-center text-2xl"
                >
                  +
                </button>
              </div>
            </div>

            {/* Payment Type */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Payment Type</h2>
              <div className="flex gap-3">
                <button
                  onClick={() => setPaymentType("advance")}
                  className={`flex-1 py-3 rounded-lg ${
                    paymentType === "advance" ? "bg-[#0E2D33] text-white" : "bg-white border border-gray-300"
                  }`}
                >
                  Advance ₹{packageData.advancePayment}
                </button>
                <button
                  onClick={() => setPaymentType("full")}
                  className={`flex-1 py-3 rounded-lg ${
                    paymentType === "full" ? "bg-[#0E2D33] text-white" : "bg-white border border-gray-300"
                  }`}
                >
                  Full Payment
                </button>
              </div>
            </div>

            {/* Invoice Details */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Invoice Details</h2>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div className="flex justify-between">
                  <span>
                    Package Price ({numberOfSeats} {numberOfSeats === 1 ? "person" : "persons"}):
                  </span>
                  <span><Price amountINR={packageData?.offerPrice * numberOfSeats} /></span>
                </div>
                {selectedAddons.map((addonId) => {
                  const addon = packageData?.additionalServices?.find((a) => a.id === addonId)
                  if (addon?.price) {
                    return (
                      <div key={addon.id} className="flex justify-between text-gray-600">
                        <span>
                          {addon.name} ({numberOfSeats} {numberOfSeats === 1 ? "person" : "persons"}):
                        </span>
                        <span><Price amountINR={addon.price * numberOfSeats} /></span>
                      </div>
                    )
                  }
                  return null
                })}
                <div className="flex justify-between">
                  <span>GST (5.00%):</span>
                  <span><Price amountINR={calculateGST()} /></span>
                </div>
                <div className="flex justify-between font-bold border-t border-gray-300 pt-3">
                  <span>Total Amount:</span>
                  <span><Price amountINR={calculateTotal()} /></span>
                </div>
                <div className="flex justify-between text-[#0E2D33] font-bold">
                  <span>{paymentType === "advance" ? "Advance Payment:" : "Payable Amount:"}</span>
                  <span><Price amountINR={calculatePayableAmount()} /></span>
                </div>
                {paymentType === "advance" && (
                  <div className="flex justify-between text-gray-600">
                    <span>Remaining Amount:</span>
                    <span><Price amountINR={calculateRemainingAmount()} /></span>
                  </div>
                )}
              </div>
            </div>

            {/* Apply Coupon */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Apply Coupon</h2>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter coupon code"
                  className="flex-1 px-4 py-3 border rounded-lg"
                />
                <button className="px-6 py-3 bg-[#0E2D33] text-white rounded-lg hover:bg-[#FF8744]">Apply</button>
              </div>
            </div>

            {/* Book Now Button */}
            <button
              onClick={handleBooking}
              className="w-full py-4 bg-[#0E2D33] text-white rounded-lg hover:bg-[#FF8744] transition flex items-center justify-center gap-2 text-lg font-medium"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingComponent

