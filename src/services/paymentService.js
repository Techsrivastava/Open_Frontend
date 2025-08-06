const API_URL = 'https://openbacken-production.up.railway.app/api';

// Create Razorpay order
export const createOrder = async (orderOptions) => {
  try {
    // Validate required fields
    if (!orderOptions.amount) {
      throw new Error('Amount is required');
    }

    // Prepare order data
    const orderData = {
      amount: orderOptions.amount,
      currency: orderOptions.currency || 'INR',
      receipt: orderOptions.receipt || `receipt_${Date.now()}`,
      notes: orderOptions.notes || {},
      ...orderOptions
    };

    // Log the request payload
    console.log('Creating order with options:', {
      ...orderData,
      amount: orderOptions.amount,
      originalAmount: orderOptions.amount
    });

    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication token not found');
    }

    const response = await fetch(`${API_URL}/payments/create-order`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(orderData)
    });
    
    // Log the response status
    console.log('Order creation response status:', response.status);
    
    const data = await response.json();
    console.log('Order creation response:', data);
    
    if (!response.ok) {
      throw new Error(data.message || `Server error: ${response.status}`);
    }

    if (!data.success) {
      throw new Error(data.message || 'Failed to create order');
    }

    // Return the complete order data
    return {
      id: data.data.orderId,
      amount: data.data.amount,
      currency: data.data.currency,
      receipt: data.data.receipt,
      notes: data.data.notes,
      status: data.data.status
    };
  } catch (error) {
    console.error('Error creating order:', {
      message: error.message,
      stack: error.stack,
      orderOptions: {
        amount: orderOptions?.amount,
        currency: orderOptions?.currency,
        receipt: orderOptions?.receipt
      }
    });
    throw new Error(error.message || 'Failed to create order');
  }
};

// Validate Razorpay payment
export const validatePayment = async (paymentData) => {
  try {
    // Validate required fields
    if (!paymentData.razorpay_order_id || !paymentData.razorpay_payment_id || 
        !paymentData.razorpay_signature) {
      throw new Error('Missing required payment validation fields');
    }

    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication token not found');
    }

    console.log('Validating payment:', {
      orderId: paymentData.razorpay_order_id,
      paymentId: paymentData.razorpay_payment_id
    });

  const response = await fetch(`${API_URL}/payments/validate`, {
    method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
    body: JSON.stringify(paymentData)
  });
    
    console.log('Payment validation response status:', response.status);
    
    const data = await response.json();
    console.log('Payment validation response:', data);
    
    if (!response.ok) {
      throw new Error(data.msg || `Server error: ${response.status}`);
    }

    return {
      success: true,
      orderId: data.orderId,
      paymentId: data.paymentId
    };
  } catch (error) {
    console.error('Error validating payment:', {
      message: error.message,
      stack: error.stack,
      paymentData: {
        orderId: paymentData?.razorpay_order_id,
        paymentId: paymentData?.razorpay_payment_id
      }
    });
    throw new Error(error.message || 'Payment validation failed');
  }
};

// Get payment details for a booking
export const getPaymentDetails = async (bookingId) => {
  try {
    if (!bookingId) {
      throw new Error('Booking ID is required');
    }

    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication token not found');
    }

    console.log('Getting payment details for booking:', bookingId);

    const response = await fetch(`${API_URL}/payments/booking/${bookingId}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('Payment details response status:', response.status);
    
    const data = await response.json();
    console.log('Payment details response:', data);
    
    if (!response.ok) {
      throw new Error(data.message || `Server error: ${response.status}`);
    }

    if (!data.success) {
      throw new Error(data.message || 'Failed to get payment details');
    }
    
    return {
      paymentStatus: data.data.paymentStatus,
      paymentId: data.data.paymentId,
      paymentDetails: data.data.paymentDetails
    };
  } catch (error) {
    console.error('Error getting payment details:', {
      message: error.message,
      stack: error.stack,
      bookingId
    });
    throw new Error(error.message || 'Failed to get payment details');
  }
};