import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { toast } from "react-toastify";

// Replace with your actual backend URL!
const SOCKET_URL = "http://localhost:5000";

export default function NotificationListener() {
  const [socket, setSocket] = useState(null);
  // Get userId from localStorage or your auth context
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) {
      console.log("[Notification] No userId found in localStorage. Not connecting to socket.");
      return;
    }

    // Connect to Socket.IO server
    const socketInstance = io(SOCKET_URL, { transports: ["websocket"] });
    setSocket(socketInstance);
    console.log("[Notification] Socket.IO connecting to:", SOCKET_URL);

    // Join the user's room
    socketInstance.emit("join", userId);
    console.log("[Notification] Emitted join event for userId:", userId);

    // Listen for notifications
    socketInstance.on("notification", (notification) => {
      console.log("[Notification] Received notification:", notification);
      toast.info(notification.message || "You have a new notification!");
    });

    socketInstance.on("connect", () => {
      console.log("[Notification] Socket.IO connected:", socketInstance.id);
    });
    socketInstance.on("disconnect", () => {
      console.log("[Notification] Socket.IO disconnected");
    });
    socketInstance.on("connect_error", (err) => {
      console.error("[Notification] Socket.IO connection error:", err);
    });

    // Cleanup on unmount
    return () => {
      socketInstance.disconnect();
      console.log("[Notification] Socket.IO disconnected (component unmount)");
    };
  }, [userId]);

  return null; // This component does not render anything
} 