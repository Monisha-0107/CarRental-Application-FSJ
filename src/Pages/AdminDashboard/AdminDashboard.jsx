import React from "react";
import car7 from "../../assets/cars_7.jpg";
import {
  PieChart, Pie, Cell, ResponsiveContainer,
  BarChart, Bar, XAxis, Tooltip
} from "recharts";
import { FaCar, FaUsers, FaBell } from "react-icons/fa";
import NavBar from "../../Components/NavBar";

const pieData = [
  { name: "Available", value: 10 },
  { name: "Rented", value: 4 },
  { name: "Maintenance", value: 2 },
];

const COLORS = ["#3b82f6", "#f59e0b", "#10b981"];

const barData = [
  { name: "Jan", value: 2000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 4000 },
  { name: "Apr", value: 5000 },
  { name: "May", value: 6000 },
  { name: "Jun", value: 7000 },
];

const AdminDashboard = () => {
  return (
    <div className="flex bg-gray-100 min-h-screen">
 
      <NavBar/>

      {/* MAIN */}
      <div className="flex-1 p-6">

        {/* TOPBAR */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-10">
            <span className="font-medium">Home</span>
            <span>Car</span>
            <span>About</span>
          </div>

          <div className="flex items-center gap-4">
            <FaBell />
            <img src="https://i.pravatar.cc/40" className="rounded-full" />
          </div>
        </div>

        {/* WELCOME */}
        <h1 className="text-2xl font-semibold mb-4">
          Welcome back, Monisha !! 😊
        </h1>

        {/* TOP CARDS */}
        <div className="grid grid-cols-4 gap-4 mb-6">

          <div className="bg-white p-4 rounded-xl shadow flex justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Cars</p>
              <h2 className="text-xl font-bold">8</h2>
            </div>
            <FaCar className="text-blue-500" />
          </div>

          <div className="bg-white p-4 rounded-xl shadow flex justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Bookings</p>
              <h2 className="text-xl font-bold">8</h2>
            </div>
            <FaUsers className="text-blue-500" />
          </div>

          <div className="bg-white p-4 rounded-xl shadow flex justify-between">
            <div>
              <p className="text-gray-500 text-sm">Pending</p>
              <h2 className="text-xl font-bold">8</h2>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow flex justify-between">
            <div>
              <p className="text-gray-500 text-sm">Completed</p>
              <h2 className="text-xl font-bold">8</h2>
            </div>
          </div>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-3 gap-6">

          {/* LEFT SIDE */}
          <div className="col-span-2 space-y-6">

            {/* PIE */}
            <div className="bg-white p-5 rounded-xl shadow">
              <h2 className="font-semibold mb-3">Fleet Overview</h2>

              <div className="flex items-center justify-between">
                <div className="w-1/2 h-40">
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={pieData} dataKey="value">
                        {pieData.map((_, i) => (
                          <Cell key={i} fill={COLORS[i]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div>
                  <p>Available 10</p>
                  <p>Rented 4</p>
                  <p>Maintenance 2</p>
                </div>
              </div>
            </div>

            {/* FINANCIAL */}
            <div className="bg-white p-5 rounded-xl shadow">
              <h2 className="font-semibold mb-3">Financial Summary</h2>

              <p>Today's Revenue: ₹8,800</p>
              <p>This Week: ₹32,234</p>
              <p>Pending: ₹17,255</p>
              <p>Utilization: 69%</p>
            </div>

            {/* BOOKINGS */}
            <div className="bg-white p-5 rounded-xl shadow">
              <h2 className="font-semibold mb-3">Recent Booking</h2>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>BMW 3 Series</span>
                  <span>₹5000</span>
                  <span className="bg-green-100 px-2 rounded">Confirmed</span>
                </div>

                <div className="flex justify-between">
                  <span>Ford Explorer</span>
                  <span>₹1000</span>
                  <span className="bg-blue-100 px-2 rounded">Completed</span>
                </div>

                <div className="flex justify-between">
                  <span>Tesla Model 3</span>
                  <span>₹2400</span>
                  <span className="bg-yellow-100 px-2 rounded">Pending</span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">

            {/* REVENUE */}
            <div className="bg-white p-5 rounded-xl shadow">
              <h2 className="font-semibold mb-3">Monthly Revenue</h2>

              <div className="h-40">
                <ResponsiveContainer>
                  <BarChart data={barData}>
                    <XAxis dataKey="name" />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* SUPPORT */}
            <div className="bg-white p-5 rounded-xl shadow">
              <h2 className="font-semibold mb-3">Support Chat</h2>
              <p>🚗 3 bookings pending approval</p>
              <p>🚨 2 vehicles need inspection</p>

              <button className="mt-3 bg-black text-white px-4 py-2 rounded-lg w-full">
                View Alerts
              </button>
            </div>

            {/* CAR IMAGES */}
            <div className="space-y-3">
              <img src="C:\Users\monis\OneDrive\Desktop\CarRentalApp\client\src\assets\cars_7.jpg" className="rounded-xl" />
              <img src="data:image/jpeg;base64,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" className="rounded-xl" />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;