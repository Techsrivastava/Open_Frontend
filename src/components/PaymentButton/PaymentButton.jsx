import { useState } from 'react';
import { createOrder, verifyPayment } from '../../services/paymentService';
import { toast } from 'react-toastify';

const PaymentButton = ({ bookingId, amount, customerDetails, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    try {
      setLoading(true);
      
      // Create order
      const orderData = await createOrder(bookingId, amount);
      
      if (!orderData.success) {
        throw new Error(orderData.message || 'Failed to create order');
      }
      
      // Configure Razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.data.amount,
        currency: orderData.data.currency,
        order_id: orderData.data.orderId,
        name: 'Open Door Expeditions',
        description: 'Payment for Booking',
        handler: async function (response) {
          try {
            // Verify payment
            const verificationResult = await verifyPayment(response, bookingId);
            if (verificationResult.success) {
              toast.success('Payment successful!');
              if (onSuccess) {
                onSuccess(verificationResult.data);
              }
            } else {
              toast.error('Payment verification failed!');
            }
          } catch (error) {
            console.error('Payment verification error:', error);
            toast.error('Error verifying payment. Please contact support.');
          }
        },
        prefill: {
          name: customerDetails.name,
          email: customerDetails.email,
          contact: customerDetails.phone
        },
        theme: {
          color: '#0E2D33'
        },
        modal: {
          ondismiss: function() {
            setLoading(false);
          }
        }
      };

      // Initialize Razorpay
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Payment initiation error:', error);
      toast.error('Error initiating payment. Please try again.');
      setLoading(false);
    }
  };

  return (
    <button 
      onClick={handlePayment} 
      disabled={loading}
      className="w-full bg-[#0E2D33] text-white py-3 rounded-lg flex items-center justify-center hover:bg-[#FF8744] transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
    >
      {loading ? (
        <div className="flex items-center">
          <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
          <span>Processing...</span>
        </div>
      ) : (
        <span>Pay Now</span>
      )}
    </button>
  );
};

export default PaymentButton; 