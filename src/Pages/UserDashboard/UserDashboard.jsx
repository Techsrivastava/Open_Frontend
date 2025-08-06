import { useState, useEffect } from "react";
import { IoMdNotificationsOutline } from "react-icons/io";
import Navbar from "../../components/Header/Navbar";
import { IconDashboard, IconHeart, IconPlane, IconSettings, IconUser, IconEdit, IconSave, IconX } from "@tabler/icons-react";
import { FaUserCircle } from "react-icons/fa";
import { FiLogOut, FiMenu, FiX, FiUpload } from "react-icons/fi";
import API from "../../utils/api";
import { toast } from "react-hot-toast";

const UserDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [userData, setUserData] = useState(null);
  const [trips, setTrips] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUserData, setEditedUserData] = useState(null);
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setIsLoading(true);
      const res = await API.get("/users/profile");
      setUserData(res.data);
      setEditedUserData(res.data);
    } catch (err) {
      toast.error("Failed to fetch user data");
      console.error("Error fetching user data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProfileUpdate = async () => {
    try {
      const formData = new FormData();
      Object.keys(editedUserData).forEach(key => {
        formData.append(key, editedUserData[key]);
      });
      if (profileImage) {
        formData.append('profileImage', profileImage);
      }

      await API.put("/users/profile", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      toast.success("Profile updated successfully");
      setIsEditing(false);
      fetchUserData();
    } catch (err) {
      toast.error("Failed to update profile");
      console.error("Error updating profile:", err);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditedUserData(prev => ({ ...prev, profileImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedUserData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogout = async () => {
    try {
      await API.post("/auth/logout");
      localStorage.removeItem("token");
      window.location.href = "/login";
    } catch (err) {
      toast.error("Failed to logout");
      console.error("Error logging out:", err);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#0E2D33]"></div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? "w-64" : "w-20"} bg-white p-5 shadow-lg transition-all duration-300 relative`}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="absolute top-5 right-[-15px] bg-[#0E2D33] text-white p-2 rounded-full shadow-md hover:bg-[#0E2D33]/90 transition-all"
          >
            {sidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
          
          <div className="text-center mb-6">
            <div className="relative inline-block">
              <img
                src={userData?.profileImage || "https://via.placeholder.com/80"}
                alt="Profile"
                className="w-20 h-20 rounded-full mx-auto object-cover border-4 border-[#0E2D33]"
              />
              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-[#0E2D33] text-white p-1 rounded-full cursor-pointer hover:bg-[#0E2D33]/90">
                  <FiUpload size={16} />
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>
              )}
            </div>
            <h2 className="text-lg font-semibold mt-2">{userData?.name || "User"}</h2>
            <p className="text-gray-500 text-sm">{userData?.email}</p>
            <p className="text-gray-500 text-sm">{currentTime}</p>
          </div>
          
          <ul className="space-y-4">
            {[ 
              { icon: <IconDashboard size={24} />, label: "Dashboard" },
              { icon: <IconPlane size={24} />, label: "My Trips" },
              { icon: <IconHeart size={24} />, label: "Wishlist" },
              { icon: <IconUser size={24} />, label: "Profile" },
              { icon: <IconSettings size={24} />, label: "Settings" },
            ].map((item, index) => (
              <li 
                key={index} 
                onClick={() => setActiveTab(item.label)}
                className={`flex items-center space-x-3 text-gray-700 hover:text-[#0E2D33] cursor-pointer p-2 rounded-lg hover:bg-gray-100 transition-all ${
                  activeTab === item.label ? "bg-[#0E2D33]/10 text-[#0E2D33]" : ""
                }`}
              >
                {item.icon}
                <span className={!sidebarOpen ? "hidden" : "block"}>{item.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 text-center">
            <button
              onClick={handleLogout}
              className="flex items-center justify-center w-full bg-red-500 text-white py-2 rounded-lg shadow-md hover:bg-red-600 transition-all"
            >
              <FiLogOut size={20} className="mr-2" /> Logout
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">{activeTab}</h2>
            <div className="flex items-center space-x-4">
            <IoMdNotificationsOutline size={28} className="text-gray-600 cursor-pointer hover:text-[#0E2D33]" />
            </div>
          </div>

          <div className="space-y-6">
            {activeTab === "Dashboard" && (
              <div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { title: "Upcoming Trips", value: userData?.upcomingTrips || "0" },
                    { title: "Total Bookings", value: userData?.totalBookings || "0" },
                    { title: "Rewards Earned", value: `₹${userData?.rewards || "0"}` }
                  ].map((item, i) => (
                    <div key={i} className="bg-white p-6 shadow-lg rounded-lg text-center hover:shadow-xl transition-all border border-gray-100">
                      <h3 className="text-lg font-semibold text-gray-600">{item.title}</h3>
                      <p className="text-3xl font-bold text-[#0E2D33] mt-2">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab === "Profile" && (
              <div className="bg-white p-8 shadow-xl rounded-lg border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">Profile Information</h3>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center space-x-2 bg-[#0E2D33] text-white px-4 py-2 rounded-lg hover:bg-[#0E2D33]/90 transition-all"
                    >
                      <IconEdit size={20} />
                      <span>Edit Profile</span>
                    </button>
                  ) : (
                    <div className="flex space-x-2">
                      <button
                        onClick={handleProfileUpdate}
                        className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-all"
                      >
                        <IconSave size={20} />
                        <span>Save</span>
                      </button>
                      <button
                        onClick={() => {
                          setIsEditing(false);
                          setEditedUserData(userData);
                          setProfileImage(null);
                        }}
                        className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all"
                      >
                        <IconX size={20} />
                        <span>Cancel</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={isEditing ? editedUserData?.name : userData?.name}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent disabled:bg-gray-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={isEditing ? editedUserData?.email : userData?.email}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent disabled:bg-gray-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={isEditing ? editedUserData?.phone : userData?.phone}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent disabled:bg-gray-100"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                      <textarea
                        name="address"
                        value={isEditing ? editedUserData?.address : userData?.address}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        rows="3"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent disabled:bg-gray-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                      <textarea
                        name="bio"
                        value={isEditing ? editedUserData?.bio : userData?.bio}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        rows="3"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent disabled:bg-gray-100"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === "My Trips" && (
              <div className="bg-white p-8 shadow-xl rounded-lg border border-gray-100">
                <h3 className="text-2xl font-bold mb-6 text-gray-800">Your Upcoming Trips</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {trips.map((trip, index) => (
                    <div key={index} className="p-6 border rounded-lg shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50">
                      <h4 className="text-xl font-semibold mb-2 text-gray-800">Trip to {trip.destination}</h4>
                      <p className="text-gray-500 mb-1">Departure: {trip.date}</p>
                      <p className="text-gray-700 font-semibold">Amount Paid: {trip.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default UserDashboard;