import React from "react";
import { useNavigate } from "react-router-dom";

// Import your assets
import car7 from "../../assets/cars_7.jpg";
import car13 from "../../assets/cars_13(toyata).jpg";
import car14 from "../../assets/cars_14(jeep Wrangler).jpg";
import car11 from "../../assets/cars_11(Porsche).jpg";
import car12 from "../../assets/cars_12.jpg";
import car15 from "../../assets/cars_15(benz).jpg";
import NavBar from "../../Components/NavBar";

const AllCarsPage = () => {
  const navigate = useNavigate();

  // Your full fleet of cars
  const allCars = [
    { id: 1, name: "Audi R8 Spyder", price: "45,000", img: car12, type: "Automatic", seats: 2, rating: 4.9 },
    { id: 2, name: "BMW M4 Competition", price: "32,000", img: car7, type: "Automatic", seats: 4, rating: 4.8 },
    { id: 3, name: "Porsche 911 GT3", price: "55,000", img: car11, type: "Manual", seats: 2, rating: 5.0 },
    { id: 4, name: "Toyota Camry", price: "4,500", img: car13, type: "Automatic", seats: 5, rating: 4.5 },
    { id: 5, name: "Jeep Wrangler", price: "8,000", img: car14, type: "Manual", seats: 5, rating: 4.7 },
    { id: 6, name: "Benz", price: "10,000", img: car15, type: "Manual", seats: 4, rating: 5.0 },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 mx-10">

      <NavBar/>

      {/* ✅ MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col ml-64">

        {/* Top Header Navigation */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-10 sticky top-0 z-40">
          <div className="flex items-center gap-10">
            <nav className="flex gap-8 text-sm font-bold text-gray-500">
              <span
                className="hover:text-black cursor-pointer"
                onClick={() => navigate("/dashboard")}
              >
                Home
              </span>

              <span className="text-black border-b-2 border-blue-600 pb-1">
                Car
              </span>

              <span className="hover:text-black cursor-pointer">
                About
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search cars..."
                className="bg-gray-100 pl-10 pr-4 py-2 rounded-full text-xs outline-none border border-transparent focus:border-blue-400 w-64 transition-all"
              />
              <span className="absolute left-4 top-2 text-gray-400 text-xs">
                🔍
              </span>
            </div>

            <div className="w-10 h-10 rounded-full bg-blue-100 overflow-hidden border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity">
              <img
                src="https://ui-avatars.com/api/?name=Guest&background=0D8ABC&color=fff"
                alt="User"
              />
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-8 max-w-[1400px] mx-auto w-full">

          {/* SEARCH FILTERS SECTION */}
          <div className="bg-white p-8 rounded-[30px] shadow-sm border border-gray-100 mb-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider ml-1">
                  Vehicle Type
                </label>
                <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium outline-none">
                  <option>Select Type</option>
                  <option>Sedan</option>
                  <option>SUV</option>
                  <option>Sports</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider ml-1">
                  Brand
                </label>
                <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium outline-none">
                  <option>Select Brand</option>
                  <option>Audi</option>
                  <option>BMW</option>
                  <option>Porsche</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider ml-1">
                  Price Range
                </label>
                <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium outline-none">
                  <option>All Prices</option>
                  <option>Under ₹10,000</option>
                  <option>₹10,000 - ₹30,000</option>
                  <option>Above ₹30,000</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider ml-1">
                  Availability
                </label>
                <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium outline-none">
                  <option>Available Now</option>
                  <option>Limited</option>
                  <option>Booked</option>
                </select>
              </div>

            </div>

            <button className="w-full bg-[#1a1a1a] text-white py-4 rounded-xl font-bold hover:bg-black">
              Search Vehicle
            </button>
          </div>

          {/* CAR GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {allCars.map((car) => (
              <div
                key={car.id}
                className="bg-white p-5 rounded-[30px] shadow-sm hover:shadow-xl transition-all"
              >
                <img
                  src={car.img}
                  alt={car.name}
                  className="h-48 w-full object-cover rounded-xl mb-4"
                />

                <h3 className="font-black text-xl">{car.name}</h3>

                <p className="text-gray-400 text-sm mb-4">
                  ⚙️ {car.type} • 👤 {car.seats} Seats
                </p>

                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">₹{car.price}/day</span>

                  <div className="flex gap-2">

                    {/* DETAILS BUTTON */}
                    <button
                      onClick={() => navigate(`/car/${car.id}`, { state: car })}
                      className="p-3 bg-gray-100 rounded-xl text-xs font-bold hover:bg-gray-200"
                    >
                      Details
                    </button>

                    {/* BOOK NOW BUTTON */}
                    <button
                      onClick={() => navigate(`/booking/${car.id}`, { state: car })}
                      className="px-5 py-3 bg-black text-white rounded-xl text-xs font-bold hover:bg-gray-900"
                    >
                      Book Now
                    </button>

                  </div>
                </div>

              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
};

export default AllCarsPage;