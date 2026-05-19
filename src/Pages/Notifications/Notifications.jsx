import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.svg";
import NavBar from "../../Components/NavBar";

const Notifications = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "document",
      title: "Driving License Approved",
      message: "Your driving license has been successfully verified.",
      time: "2 hours ago",
      status: "success",
      read: false,
    },
    {
      id: 2,
      type: "payment",
      title: "Payment Successful",
      message: "Your payment of ₹2,500 has been completed.",
      time: "5 hours ago",
      status: "success",
      read: false,
    },
    {
      id: 3,
      type: "booking",
      title: "Car Booked",
      message: "Your car booking has been confirmed.",
      time: "1 day ago",
      status: "info",
      read: true,
    },
    {
      id: 4,
      type: "document",
      title: "Verification Pending",
      message: "Your ID proof is under review.",
      time: "2 days ago",
      status: "pending",
      read: true,
    },
    {
      id: 5,
      type: "payment",
      title: "Payment Failed",
      message: "Your last transaction failed. Please retry.",
      time: "3 days ago",
      status: "error",
      read: true,
    },
  ]);

  const markAllRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(updated);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "success":
        return "bg-gray-900 text-white";
      case "pending":
        return "bg-gray-200 text-gray-700";
      case "error":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

    <NavBar/>
      {/* MAIN */}
      <div className="flex-1 p-10 max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">
              Notifications
            </h1>
            <p className="text-gray-500 text-sm">
              Stay updated with your bookings and activities
            </p>
          </div>

          <button
            onClick={markAllRead}
            className="text-sm px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
          >
            Mark all as read
          </button>
        </div>

        {/* NOTIFICATIONS LIST */}
        <div className="space-y-4">

          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-5 rounded-xl border transition ${
                n.read
                  ? "bg-white border-gray-200"
                  : "bg-gray-50 border-gray-300"
              }`}
            >

              <div className="flex justify-between items-start">

                <div>
                  <h3 className="font-medium text-gray-800">{n.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {n.message}
                  </p>
                </div>

                <span
                  className={`text-xs px-3 py-1 rounded-full ${getStatusStyle(
                    n.status
                  )}`}
                >
                  {n.status}
                </span>

              </div>

              <div className="text-xs text-gray-400 mt-3">
                {n.time}
              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Notifications;