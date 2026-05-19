import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const CarDetails = () => {
  const { state: car } = useLocation();
  const navigate = useNavigate();

  if (!car) return <div className="p-10">No Car Data Found</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-sm font-bold text-blue-600 hover:underline"
      >
        ← Back to Cars
      </button>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

        {/* LEFT - IMAGE */}
        <div className="bg-white rounded-3xl shadow-lg p-4">
          <img
            src={car.img}
            alt={car.name}
            className="w-full h-[350px] object-cover rounded-2xl"
          />

          {/* FEATURES */}
          <div className="flex flex-wrap gap-3 mt-6">
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium">
              ⚙️ {car.type}
            </span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium">
              👤 {car.seats} Seats
            </span>C
            <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
              ⭐ {car.rating}
            </span>
          </div>
        </div>

        {/* RIGHT - DETAILS */}
        <div className="bg-white rounded-3xl shadow-lg p-8 flex flex-col justify-between">

          <div>
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">
              {car.name}
            </h1>

            <p className="text-gray-500 text-sm mb-6">
              Experience premium driving with the {car.name}. Perfect for city rides,
              long drives, and luxury comfort.
            </p>

            {/* PRICE */}
            <div className="mb-6">
              <span className="text-gray-400 text-sm">Price Per Day</span>
              <h2 className="text-4xl font-black text-gray-900">
                ₹{car.price}
                <span className="text-lg text-gray-400"> /day</span>
              </h2>
            </div>

            {/* EXTRA FEATURES */}
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-6">
              <p>✔ Air Conditioning</p>
              <p>✔ GPS Navigation</p>
              <p>✔ Bluetooth Audio</p>
              <p>✔ Fuel Efficient</p>
              <p>✔ ABS & Safety</p>
              <p>✔ Comfortable Seats</p>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-4">
            <button
              onClick={() => navigate(-1)}
              className="w-1/2 py-3 border border-gray-300 rounded-xl font-bold hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              onClick={() => navigate(`/booking/${car.id}`, { state: car })}
              className="w-1/2 py-3 bg-black text-white rounded-xl font-bold hover:bg-blue-600 shadow-lg"
            >
              Book Now 🚗
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CarDetails;