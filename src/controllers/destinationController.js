// Verify OTP and Complete Registration
export const verifyOTPAndRegister = async (req, res) => {
  try {
    const { customerId: tempCustomerId, otp } = req.body;

    const customer = await Customer.findById(tempCustomerId);
    if (!customer) {
      return res.status(404).json({ 
        success: false, 
        message: "Customer not found" 
      });
    }

    if (!customer.verificationId) {
      return res.status(400).json({ 
        success: false, 
        message: "Verification session expired. Please request a new OTP." 
      });
    }

    if (new Date() > customer.otpExpiresAt) {
      return res.status(400).json({ 
        success: false, 
        message: "OTP has expired" 
      });
    }

    // Update customer with verified status
    customer.isVerified = true;
    customer.status = "Active";
    customer.otp = undefined;
    customer.otpExpiresAt = undefined;
    customer.verificationId = undefined;

    await customer.save();

    // Generate token
    const token = generateToken(customer._id);

    res.status(200).json({ 
      success: true, 
      message: "Registration successful. Please complete your profile.",
      data: {
        _id: customer._id,
        customerId: customer.customerId,
        name: customer.name,
        phone: customer.phone,
        location: customer.location,
        avatar: customer.avatar,
        status: customer.status,
      },
      token
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update Customer Profile
export const updateCustomerProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, location } = req.body;

    const customer = await Customer.findById(id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    // Update text fields
    customer.name = name || customer.name;
    customer.email = email || customer.email;
    customer.phone = phone || customer.phone;
    customer.location = location || customer.location;

    // Handle avatar upload from middleware
    if (req.file) {
      customer.avatar = req.file.path; // This path is from Cloudinary
    }

    const updatedCustomer = await customer.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully!",
      data: updatedCustomer,
    });
    
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({
      success: false,
      message: "An error occurred while updating the profile.",
      error: error.message,
    });
  }
};

// Admin Routes
export const getCustomers = async (req, res) => {
// ... existing code ...
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Customer's Own Profile
export const getCustomerProfile = async (req, res) => {
// ... existing code ...
// ... existing code ...
    const customerId = req.params.id.trim();
    
    const customer = await Customer.findById(customerId)
      .populate({
        path: 'bookings',
        populate: {
          path: 'package',
          select: 'name description duration location'
        }
      });
    
    if (!customer) {
      return res.status(404).json({ 
        success: false, 
        message: "Customer not found" 
      });
    }

    // Return profile information with bookings
    const profileData = {
      _id: customer._id,
      customerId: customer.customerId,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      location: customer.location,
      avatar: customer.avatar,
      status: customer.status,
// ... existing code ...

</rewritten_file> 