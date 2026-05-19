import React from "react";

export default function StaffDashboard() {
  const stats = [
    {
      title: "Total Cars",
      value: 128,
      color: "bg-blue-500",
    },
    {
      title: "Booked Cars",
      value: 42,
      color: "bg-green-500",
    },
    {
      title: "Available Cars",
      value: 86,
      color: "bg-yellow-500",
    },
    {
      title: "Pending Requests",
      value: 15,
      color: "bg-red-500",
    },
  ];

  const bookings = [
    {
      id: "BK101",
      customer: "Arun Kumar",
      car: "Hyundai Creta",
      pickup: "18 May 2026",
      returnDate: "21 May 2026",
      status: "Active",
    },
    {
      id: "BK102",
      customer: "Priya Sharma",
      car: "Toyota Innova",
      pickup: "19 May 2026",
      returnDate: "23 May 2026",
      status: "Pending",
    },
    {
      id: "BK103",
      customer: "Rahul",
      car: "Kia Seltos",
      pickup: "20 May 2026",
      returnDate: "24 May 2026",
      status: "Completed",
    },
  ];

  const cars = [
    {
      name: "Hyundai Creta",
      number: "TN 45 AB 1234",
      status: "Available",
      price: "₹2500/day",
    },
    {
      name: "Toyota Innova",
      number: "TN 45 XY 5678",
      status: "Booked",
      price: "₹3500/day",
    },
    {
      name: "Mahindra Thar",
      number: "TN 78 CD 9012",
      status: "Maintenance",
      price: "₹4500/day",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* ✅ FIXED SIDEBAR */}
      <div className="fixed top-0 left-0 h-screen w-64 bg-gray-800 text-white p-6 space-y-6">
        <h2 className="text-xl font-bold">CarRental</h2>

        <div className="space-y-4 text-sm">
          <p onClick={() => navigate("/dashboard")} className="cursor-pointer hover:text-blue-400">
            🏠 Dashboard
          </p>

          <p onClick={() => navigate("/fleet")} className="cursor-pointer hover:text-blue-400">
            📅 Booking Vehicle
          </p>

          <p onClick={() => navigate("/documents")} className="cursor-pointer hover:text-blue-400">
            📄 Documents
          </p>

          <p onClick={() => navigate("/notifications")} className="cursor-pointer hover:text-blue-400">
            🔔 Notifications
          </p>

          <p onClick={() => navigate("/support")} className="cursor-pointer hover:text-blue-400">
            🆘 Support
          </p>
        </div>
      </div>

      {/* ✅ MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col ml-64"> 

        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">

          <div>
            <h2 className="text-4xl font-bold text-gray-800">
              Welcome Back 👋
            </h2>

            <p className="text-gray-500 mt-2">
              Manage bookings, customers and vehicles efficiently.
            </p>
          </div>

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="Search..."
              className="px-4 py-3 rounded-xl border border-gray-300 outline-none"
            />

            <button className="bg-yellow-500 hover:bg-yellow-400 px-6 py-3 rounded-xl font-semibold transition">
              + Add Booking
            </button>

          </div>

        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md"
            >

              <div
                className={`w-14 h-14 ${item.color} rounded-xl mb-4`}
              ></div>

              <h3 className="text-gray-500 text-lg">
                {item.title}
              </h3>

              <p className="text-3xl font-bold text-gray-800 mt-2">
                {item.value}
              </p>

            </div>
          ))}

        </div>

        {/* BOOKINGS TABLE */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-10">

          <div className="flex justify-between items-center mb-6">

            <h3 className="text-2xl font-bold text-gray-800">
              Recent Bookings
            </h3>

            <button className="text-yellow-500 font-semibold">
              View All
            </button>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead>

                <tr className="bg-gray-100 text-gray-600">

                  <th className="p-4">Booking ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Car</th>
                  <th className="p-4">Pickup</th>
                  <th className="p-4">Return</th>
                  <th className="p-4">Status</th>

                </tr>

              </thead>

              <tbody>

                {bookings.map((booking, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-4 font-semibold">
                      {booking.id}
                    </td>

                    <td className="p-4">
                      {booking.customer}
                    </td>

                    <td className="p-4">
                      {booking.car}
                    </td>

                    <td className="p-4">
                      {booking.pickup}
                    </td>

                    <td className="p-4">
                      {booking.returnDate}
                    </td>

                    <td className="p-4">

                      <span
                        className={`px-4 py-1 rounded-full text-sm font-semibold ${
                          booking.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : booking.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {booking.status}
                      </span>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* FLEET */}
          <div className="bg-white rounded-2xl shadow-md p-6">

            <div className="flex justify-between items-center mb-6">

              <h3 className="text-2xl font-bold text-gray-800">
                Fleet Overview
              </h3>

              <button className="text-yellow-500 font-semibold">
                Manage
              </button>

            </div>

            <div className="space-y-4">

              {cars.map((car, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-gray-50 p-4 rounded-xl"
                >

                  <div>

                    <h4 className="font-bold text-lg">
                      {car.name}
                    </h4>

                    <p className="text-gray-500 text-sm">
                      {car.number}
                    </p>

                  </div>

                  <div className="text-right">

                    <p className="font-semibold">
                      {car.price}
                    </p>

                    <span
                      className={`text-sm font-semibold ${
                        car.status === "Available"
                          ? "text-green-600"
                          : car.status === "Booked"
                          ? "text-red-500"
                          : "text-yellow-500"
                      }`}
                    >
                      {car.status}
                    </span>

                  </div>

                </div>
              ))}

            </div>

          </div>

          {/* ACTIVITIES */}
          <div className="bg-white rounded-2xl shadow-md p-6">

            <div className="flex justify-between items-center mb-6">

              <h3 className="text-2xl font-bold text-gray-800">
                Staff Activities
              </h3>

              <button className="text-yellow-500 font-semibold">
                Details
              </button>

            </div>

            <div className="space-y-5">

              <div className="flex items-start gap-4">

                <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>

                <div>
                  <h4 className="font-semibold">
                    New booking confirmed
                  </h4>

                  <p className="text-gray-500 text-sm">
                    Booking BK101 confirmed successfully.
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="w-3 h-3 bg-yellow-500 rounded-full mt-2"></div>

                <div>
                  <h4 className="font-semibold">
                    Vehicle maintenance scheduled
                  </h4>

                  <p className="text-gray-500 text-sm">
                    Mahindra Thar scheduled for servicing.
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>

                <div>
                  <h4 className="font-semibold">
                    Payment received
                  </h4>

                  <p className="text-gray-500 text-sm">
                    ₹12,500 payment received from customer.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}