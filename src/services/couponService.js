import axios from 'axios'

const API_BASE_URL = 'https://openbacken-production.up.railway.app/api'

// Get available coupons for a package
export const getAvailableCoupons = async (packageId) => {
  try {
    const token = localStorage.getItem('token')
    const response = await axios.get(
      `${API_BASE_URL}/packages/${packageId}/available-coupons`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    )
    return response.data
  } catch (error) {
    console.error('Error fetching available coupons:', error)
    throw error
  }
}

// Apply coupon to package
export const applyCoupon = async (packageId, couponCode, amount) => {
  try {
    const token = localStorage.getItem('token')
    const response = await axios.post(
      `${API_BASE_URL}/packages/${packageId}/apply-coupon`,
      { couponCode, amount },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    )
    return response.data
  } catch (error) {
    console.error('Error applying coupon:', error)
    throw error
  }
}
