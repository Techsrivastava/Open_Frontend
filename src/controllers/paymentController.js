import Razorpay from 'razorpay';
import Booking from '../models/Booking.js';
import crypto from 'crypto';

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

/**
 * @desc Create a new payment order
 * @route POST /api/payments/create-order
 */
export const createOrder = async (req, res) => {
  try {
    const { amount, paymentType } = req.body;
    
    if (!amount || !paymentType) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: amount or paymentType'
      });
    }

    // Calculate the amount based on payment type
    let payableAmount = amount;
    if (paymentType === 'advance') {
      payableAmount = amount * 0.3; // 30% for advance payment
    }

    // Only send required fields to Razorpay
    const razorpayOptions = {
      amount: Math.round(payableAmount), // Amount is already in paise from frontend, just round to integer
      currency: 'INR',
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(razorpayOptions);
    
    if (!order) {
      return res.status(500).json({ 
        success: false, 
        message: 'Error creating order' 
      });
    }

    // Add our custom data to the response
    res.json({
      success: true,
      data: {
        ...order,
        paymentType,
        payableAmount
      }
    });
  } catch (err) {
    console.error('Error creating order:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Error creating order' 
    });
  }
};

/**
 * @desc Validate payment and create booking
 * @route POST /api/payments/validate
 */
export const validatePayment = async (req, res) => {
  try {
    const { 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature, 
      paymentType,
      totalAmount 
    } = req.body;

    // Validate signature
    const generated_signature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (generated_signature !== razorpay_signature) {
      return res.status(400).json({ 
        success: false, 
        message: 'Transaction is not legitimate!' 
      });
    }

    // Get user details from token
    const userId = req.user._id;
    const user = req.user;

    // Calculate payment amounts
    const bookingTotalAmount = totalAmount;
    const advanceAmount = bookingTotalAmount * 0.3; // 30% of total amount

    // Create new booking
    const booking = new Booking({
      customer: userId,
      package: req.body.packageId,
      travelDate: req.body.travelDate,
      amount: bookingTotalAmount,
      participants: req.body.participants,
      bookedBy: "Self",
      customerDetails: {
        fullName: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address || "",
        emergencyContact: user.emergencyContact || "",
        emergencyName: user.emergencyName || "",
        specialRequirements: ""
      },
      paymentId: razorpay_payment_id,
      paymentDetails: {
        orderId: razorpay_order_id,
        paymentDate: new Date(),
        paymentMethod: 'Razorpay',
        paymentType: paymentType,
        amountPaid: paymentType === 'advance' ? advanceAmount : bookingTotalAmount,
        remainingAmount: paymentType === 'advance' ? (bookingTotalAmount - advanceAmount) : 0,
        paymentStatus: paymentType === 'advance' ? 'Partial' : 'Paid',
        lastPaymentDate: new Date()
      },
      advance: paymentType === 'advance' ? advanceAmount : bookingTotalAmount,
      paymentStatus: paymentType === 'advance' ? 'Partial' : 'Paid',
      status: paymentType === 'advance' ? 'Pending' : 'Confirmed',
      paymentHistory: [{
        date: new Date(),
        amount: paymentType === 'advance' ? advanceAmount : bookingTotalAmount,
        type: paymentType === 'advance' ? 'Advance' : 'Full',
        status: 'Paid',
        paymentId: razorpay_payment_id
      }],
      confirmedAt: paymentType === 'full' ? new Date() : null
    });

    await booking.save();

    // Send success response with updated booking details
    res.status(200).json({
      success: true,
      message: 'Payment verified and booking created successfully',
      data: {
        bookingId: booking._id,
        paymentStatus: booking.paymentStatus,
        bookingStatus: booking.status,
        totalAmount: bookingTotalAmount,
        amountPaid: booking.paymentDetails.amountPaid,
        remainingAmount: booking.paymentDetails.remainingAmount,
        paymentType: paymentType,
        paymentHistory: booking.paymentHistory,
        confirmedAt: booking.confirmedAt
      }
    });
  } catch (error) {
    console.error('Error validating payment:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error validating payment' 
    });
  }
};

/**
 * @desc Get payment details for a booking
 * @route GET /api/payments/booking/:bookingId
 */
export const getPaymentDetails = async (req, res) => {
  try {
    const { bookingId } = req.params;
    
    if (!bookingId) {
      return res.status(400).json({
        success: false,
        message: 'Booking ID is required'
      });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ 
        success: false, 
        message: 'Booking not found' 
      });
    }

    res.status(200).json({
      success: true,
      data: {
        paymentStatus: booking.paymentStatus,
        paymentId: booking.paymentId,
        paymentDetails: booking.paymentDetails,
        totalAmount: booking.amount,
        amountPaid: booking.paymentDetails.amountPaid,
        remainingAmount: booking.paymentDetails.remainingAmount,
        paymentType: booking.paymentDetails.paymentType
      }
    });
  } catch (error) {
    console.error('Error getting payment details:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error getting payment details' 
    });
  }
}; 