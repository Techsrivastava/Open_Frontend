import express from 'express';
import { createOrder, validatePayment, getPaymentDetails } from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create Razorpay order
router.post('/create-order', protect, createOrder);

// Validate payment
router.post('/validate', protect, validatePayment);

// Get payment details
router.get('/booking/:bookingId', protect, getPaymentDetails);

export default router; 