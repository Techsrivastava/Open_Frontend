"use client"

import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { FiTag, FiPercent, FiClock, FiCheck, FiX } from 'react-icons/fi'
import { getAvailableCoupons, applyCoupon } from '../services/couponService'
import Modal from "./ui/Modal"

const CouponSection = ({ 
  packageId, 
  packagePrice, 
  onCouponApplied, 
  onCouponRemoved,
  appliedCoupon,
  numberOfSeats = 1,
  totalAmount = 0,
  paymentType = 'full'
}) => {
  const [couponCode, setCouponCode] = useState('')
  const [availableCoupons, setAvailableCoupons] = useState([])
  const [showAvailableCoupons, setShowAvailableCoupons] = useState(false)
  const [isApplying, setIsApplying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [showAdvanceModal, setShowAdvanceModal] = useState(false)

  // Fetch available coupons when component mounts
  useEffect(() => {
    if (packageId) {
      fetchAvailableCoupons()
    }
  }, [packageId])

  const fetchAvailableCoupons = async () => {
    try {
      setIsLoading(true)
      const response = await getAvailableCoupons(packageId)
      if (response.success) {
        setAvailableCoupons(response.data.availableCoupons || [])
      }
    } catch (error) {
      console.error('Error fetching coupons:', error)
      // Don't show error toast for coupon fetch failure as it's not critical
    } finally {
      setIsLoading(false)
    }
  }

  const handleApplyCoupon = async (code = couponCode) => {
    if (!code.trim()) {
      toast.error('Please enter a coupon code')
      return
    }

    // If paymentType is advance, show modal and return
    if (paymentType === 'advance') {
      setShowAdvanceModal(true)
      return
    }

    // Calculate the total amount for coupon validation
    const amountForValidation = totalAmount > 0 ? totalAmount : (packagePrice * numberOfSeats)

    try {
      setIsApplying(true)
      const response = await applyCoupon(packageId, code.trim(), amountForValidation)

      let discount = response.data.discount
      let couponDetails = response.data.coupon

      // If backend discount is 0, calculate on frontend
      if (discount === 0 && couponDetails) {
        if (couponDetails.type === 'percentage') {
          // Check minPurchase
          if (amountForValidation >= couponDetails.minPurchase) {
            discount = Math.min(
              (amountForValidation * couponDetails.discount) / 100,
              couponDetails.maxDiscount || Infinity
            )
          }
        } else if (couponDetails.type === 'flat') {
          if (amountForValidation >= couponDetails.minPurchase) {
            discount = couponDetails.discount
          }
        }
      }

      const couponData = {
        code: couponDetails.code,
        discount: Math.round(discount),
        finalPrice: amountForValidation - Math.round(discount),
        type: couponDetails.type,
        couponDiscount: couponDetails.discount
      }

      onCouponApplied(couponData)
      setCouponCode('')
      setShowAvailableCoupons(false)

      toast.success(
        `Coupon applied! You saved ₹${Math.round(discount).toLocaleString()}`
      )
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to apply coupon'
      toast.error(errorMessage)
    } finally {
      setIsApplying(false)
    }
  }

  const handleRemoveCoupon = () => {
    onCouponRemoved()
    setCouponCode('')
    toast.info('Coupon removed')
  }

  const formatDiscount = (coupon) => {
    if (coupon.couponDetails.type === 'percentage') {
      return `${coupon.couponDetails.discount}% OFF`
    } else {
      return `₹${coupon.couponDetails.discount} OFF`
    }
  }

  const calculatePotentialSavings = (coupon) => {
    const basePrice = packagePrice * numberOfSeats
    if (coupon.couponDetails.type === 'percentage') {
      const discount = (basePrice * coupon.couponDetails.discount) / 100
      return Math.min(discount, coupon.couponDetails.maxDiscount || discount)
    } else {
      return coupon.couponDetails.discount
    }
  }

  return (
    <div className="space-y-4">
      {/* Applied Coupon Display */}
      {appliedCoupon && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <FiCheck className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-green-800">
                  Coupon Applied: {appliedCoupon.code}
                </p>
                <p className="text-sm text-green-600">
                  You saved ₹{appliedCoupon.discount.toLocaleString()}
                </p>
              </div>
            </div>
            <button
              onClick={handleRemoveCoupon}
              className="text-green-600 hover:text-green-800 p-1"
              title="Remove coupon"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Coupon Input Section */}
      {!appliedCoupon && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-medium">Apply Coupon</h3>
            {availableCoupons.length > 0 && (
              <button
                onClick={() => setShowAvailableCoupons(!showAvailableCoupons)}
                className="text-sm text-[#0E2D33] hover:text-[#FF8744] flex items-center gap-1"
              >
                <FiTag className="w-4 h-4" />
                View Available ({availableCoupons.length})
              </button>
            )}
          </div>

          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
              placeholder="Enter coupon code"
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:border-[#0E2D33] uppercase"
              disabled={isApplying}
            />
            <button
              onClick={() => handleApplyCoupon()}
              disabled={isApplying || !couponCode.trim()}
              className={`px-6 py-2 rounded-lg transition-colors ${
                isApplying || !couponCode.trim()
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-[#0E2D33] text-white hover:bg-[#FF8744]'
              }`}
            >
              {isApplying ? 'Applying...' : 'Apply'}
            </button>
          </div>

          {/* Available Coupons */}
          {showAvailableCoupons && (
            <div className="border rounded-lg p-4 bg-gray-50">
              <h4 className="font-medium mb-3 text-gray-800">Available Coupons</h4>
              {isLoading ? (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-[#0E2D33] mx-auto"></div>
                </div>
              ) : availableCoupons.length > 0 ? (
                <div className="space-y-3">
                  {availableCoupons.map((coupon) => (
                    <div
                      key={coupon._id}
                      className="bg-white border border-gray-200 rounded-lg p-3 hover:border-[#0E2D33] transition-colors cursor-pointer"
                      onClick={() => handleApplyCoupon(coupon.code)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#0E2D33]/10 rounded-full flex items-center justify-center">
                            <FiPercent className="w-5 h-5 text-[#0E2D33]" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-[#0E2D33]">
                                {coupon.code}
                              </span>
                              <span className="text-sm bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                                {formatDiscount(coupon)}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600">
                              Save ₹{calculatePotentialSavings(coupon).toLocaleString()}
                            </p>
                            {coupon.couponDetails.minPurchase > 0 && (
                              <p className="text-xs text-gray-500">
                                Min. purchase: ₹{coupon.couponDetails.minPurchase.toLocaleString()}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <FiClock className="w-3 h-3" />
                            <span>
                              {coupon.couponDetails.validity.daysRemaining} days left
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {coupon.couponDetails.remainingUses} uses left
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">
                  No coupons available for this package
                </p>
              )}
            </div>
          )}
        </div>
      )}

      <Modal
        isOpen={showAdvanceModal}
        onClose={() => setShowAdvanceModal(false)}
        title="Coupon Not Valid"
      >
        <p>This coupon is only valid for <b>Full Payment</b> bookings.</p>
        <button
          className="mt-4 px-4 py-2 bg-[#0E2D33] text-white rounded hover:bg-[#FF8744]"
          onClick={() => setShowAdvanceModal(false)}
        >
          OK
        </button>
      </Modal>
    </div>
  )
}

export default CouponSection
