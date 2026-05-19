import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import NavBar from "../../Components/NavBar";

const BookingPage = () => {
  const { state: car } = useLocation();
  const navigate = useNavigate();

  // =========================
  // STATES
  // =========================
  const [pickupBranch, setPickupBranch] =
    useState("");

  const [returnBranch, setReturnBranch] =
    useState("");

  const [pickupDate, setPickupDate] =
    useState("");

  const [pickupTime, setPickupTime] =
    useState("");

  const [returnDate, setReturnDate] =
    useState("");

  const [returnTime, setReturnTime] =
    useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] =
    useState("");

  const [gender, setGender] =
    useState("");

  const [age, setAge] = useState("");

  // =========================
  // SAFETY
  // =========================
  if (!car) {
    return (
      <div className="p-10 text-2xl font-bold">
        No Booking Data Found
      </div>
    );
  }

  // =========================
  // DAYS CALCULATION
  // =========================
  const getDays = () => {
    if (!pickupDate || !returnDate)
      return 0;

    const start = new Date(pickupDate);
    const end = new Date(returnDate);

    const diff =
      (end - start) /
      (1000 * 60 * 60 * 24);

    return diff > 0 ? diff : 0;
  };

  const days = getDays();

  const price = parseInt(
    car.price.replace(/[^\d]/g, "")
  );

  const total = days * price;

  // =========================
  // CONFIRM BOOKING
  // =========================
  const handleConfirm = () => {
    if (
      !pickupBranch ||
      !returnBranch ||
      !pickupDate ||
      !pickupTime ||
      !returnDate ||
      !returnTime ||
      !name ||
      !phone ||
      !email ||
      !address ||
      !gender ||
      !age
    ) {
      alert("Please fill all fields");
      return;
    }

    if (age < 18) {
      alert(
        "User must be at least 18 years old"
      );
      return;
    }

    navigate("/license", {
      state: {
        car,
        booking: {
          pickupBranch,
          returnBranch,
          pickupDate,
          pickupTime,
          returnDate,
          returnTime,
          days,
          total,
          name,
          phone,
          email,
          address,
          gender,
          age,
        },
      },
    });
  };

  return (
    <div className="flex min-h-screen bg-[#F4F6F9]">

      {/* SIDEBAR */}
      <NavBar />

      {/* MAIN CONTENT */}
      <main className="flex-1 ml-72 p-10">

        {/* PAGE TITLE */}
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 font-semibold">
            Vehicle Reservation
          </p>

          <h1 className="text-5xl font-black mt-2">
            Booking Details
          </h1>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT SECTION */}
          <div className="lg:col-span-2 space-y-8">

            {/* CAR CARD */}
            <div className="relative overflow-hidden bg-gradient-to-r from-black/70 to-gray-900 rounded-[35px] p-8 shadow-2xl text-white">

              <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>

              <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">

                {/* LEFT */}
                <div>

                  <p className="uppercase tracking-[0.3em] text-xs text-gray-400 mb-4">
                    Premium Vehicle
                  </p>

                  <h2 className="text-5xl font-black">
                    {car.name}
                  </h2>

                  <p className="text-gray-300 mt-3 text-lg">
                    {car.type}
                  </p>

                  <div className="flex gap-4 mt-8">

                    <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl">
                      <p className="text-xs text-gray-300">
                        Price / Day
                      </p>

                      <h3 className="text-2xl font-bold mt-1">
                        {car.price}
                      </h3>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl">
                      <p className="text-xs text-gray-300">
                        Rental Days
                      </p>

                      <h3 className="text-2xl font-bold mt-1">
                        {days}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* IMAGE */}
                <img
                  src={car.img}
                  alt={car.name}
                  className="w-[380px] h-[240px] object-cover rounded-3xl shadow-2xl"
                />
              </div>
            </div>

            {/* RENTAL DETAILS */}
            <div className="bg-white rounded-[35px] shadow-xl p-8 border border-gray-100">

              <div className="flex items-center justify-between mb-8">
                <h3 className="text-3xl font-black">
                  Rental Details
                </h3>

                <p className="text-sm text-gray-400">
                  Pickup & Return Info
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <FormSelect
                  label="Pickup Branch"
                  value={pickupBranch}
                  onChange={(e) =>
                    setPickupBranch(
                      e.target.value
                    )
                  }
                  options={[
                    "Chennai",
                    "Coimbatore",
                    "Bangalore",
                  ]}
                />

                <FormSelect
                  label="Return Branch"
                  value={returnBranch}
                  onChange={(e) =>
                    setReturnBranch(
                      e.target.value
                    )
                  }
                  options={[
                    "Chennai",
                    "Coimbatore",
                    "Bangalore",
                  ]}
                />

                <FormInput
                  label="Pickup Date"
                  type="date"
                  value={pickupDate}
                  onChange={(e) =>
                    setPickupDate(
                      e.target.value
                    )
                  }
                />

                <FormInput
                  label="Pickup Time"
                  type="time"
                  value={pickupTime}
                  onChange={(e) =>
                    setPickupTime(
                      e.target.value
                    )
                  }
                />

                <FormInput
                  label="Return Date"
                  type="date"
                  value={returnDate}
                  onChange={(e) =>
                    setReturnDate(
                      e.target.value
                    )
                  }
                />

                <FormInput
                  label="Return Time"
                  type="time"
                  value={returnTime}
                  onChange={(e) =>
                    setReturnTime(
                      e.target.value
                    )
                  }
                />
              </div>
            </div>

            {/* CUSTOMER INFO */}
            <div className="bg-white rounded-[35px] shadow-xl p-8 border border-gray-100">

              <div className="flex items-center justify-between mb-8">
                <h3 className="text-3xl font-black">
                  Customer Information
                </h3>

                <p className="text-sm text-gray-400">
                  Personal Details
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div className="md:col-span-2">
                  <FormInput
                    label="Full Name"
                    type="text"
                    placeholder="Enter Full Name"
                    value={name}
                    onChange={(e) =>
                      setName(
                        e.target.value
                      )
                    }
                  />
                </div>

                <FormInput
                  label="Phone Number"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={phone}
                  onChange={(e) =>
                    setPhone(
                      e.target.value
                    )
                  }
                />

                <FormInput
                  label="Email Address"
                  type="email"
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                />

                <FormSelect
                  label="Gender"
                  value={gender}
                  onChange={(e) =>
                    setGender(
                      e.target.value
                    )
                  }
                  options={[
                    "Male",
                    "Female",
                  ]}
                />

                <FormInput
                  label="Age"
                  type="number"
                  placeholder="Enter Age"
                  value={age}
                  onChange={(e) =>
                    setAge(
                      e.target.value
                    )
                  }
                />

                <div className="md:col-span-2">
                  <label className="text-sm font-semibold text-gray-600">
                    Address
                  </label>

                  <textarea
                    rows="5"
                    placeholder="Enter Address"
                    value={address}
                    onChange={(e) =>
                      setAddress(
                        e.target.value
                      )
                    }
                    className="mt-2 w-full p-5 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SUMMARY */}
          <div>

            <div className="sticky top-10 bg-black/80 text-white rounded-[35px] p-8 shadow-2xl">

              <p className="uppercase tracking-[0.3em] text-xs text-gray-400">
                Payment Summary
              </p>

              <h3 className="text-4xl font-black mt-3 mb-10">
                Booking Summary
              </h3>

              <div className="space-y-6">

                <div className="flex justify-between items-center">
                  <span className="text-gray-400">
                    Vehicle
                  </span>

                  <span className="font-bold">
                    {car.name}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-400">
                    Duration
                  </span>

                  <span className="font-bold">
                    {days} Days
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-400">
                    Price / Day
                  </span>

                  <span className="font-bold">
                    ₹{price}
                  </span>
                </div>

                <div className="border-t border-white/10 pt-6 flex justify-between items-center">

                  <span className="text-2xl font-black">
                    Total
                  </span>

                  <span className="text-3xl font-black">
                    ₹{total}
                  </span>
                </div>
              </div>

              <button
                onClick={handleConfirm}
                className="w-full mt-10 bg-white text-black py-5 rounded-2xl font-black text-lg hover:scale-[1.02] transition-all duration-300"
              >
                Confirm Booking 🚗
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// =========================
// FORM INPUT
// =========================
const FormInput = ({
  label,
  type,
  placeholder,
  value,
  onChange,
}) => {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-600">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="mt-2 w-full p-5 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-black"
      />
    </div>
  );
};

// =========================
// FORM SELECT
// =========================
const FormSelect = ({
  label,
  value,
  onChange,
  options,
}) => {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-600">
        {label}
      </label>

      <select
        value={value}
        onChange={onChange}
        className="mt-2 w-full p-5 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-black"
      >
        <option value="">
          Select {label}
        </option>

        {options.map((option, index) => (
          <option key={index}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default BookingPage;