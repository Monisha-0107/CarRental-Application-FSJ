import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// ============================
// ASSETS
// ============================
import car1 from "../../assets/cars_6.jpg";
import car2 from "../../assets/cars_7.jpg";
import car3 from "../../assets/cars_9.jpg";
import NavBar from "../../Components/NavBar";

const adminImg = "https://i.pravatar.cc/100?img=12";
const userImg = "https://i.pravatar.cc/100?img=32";


const FleetDashboard = ({ userName = "Varsha" }) => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Dashboard");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [chatMessage, setChatMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "admin",
      text:
        "Welcome Varsha. Your identity verification is complete. How can I assist you with your booking today?",
    },
  ]);

  // ============================
  // FLEET DATA
  // ============================
  const fleet = [
    {
      id: 1,
      name: "BMW M4 Coupe",
      price: "₹45,000",
      img: car1,
      type: "Sport Coupe",
      category: "Sport",
      specs: "503 HP • 3.8s 0-100",
    },
    {
      id: 2,
      name: "Mercedes G63 AMG",
      price: "₹75,000",
      img: car2,
      type: "Premium SUV",
      category: "SUV",
      specs: "577 HP • V8 Biturbo",
    },
    {
      id: 3,
      name: "Audi RS7 Sportback",
      price: "₹55,000",
      img: car3,
      type: "Grand Tourer",
      category: "GT",
      specs: "591 HP • Quattro AWD",
    },
  ];

  // ============================
  // LOGOUT
  // ============================
  const handleLogout = () => {
    navigate("/");
  };

  // ============================
  // CHAT
  // ============================
  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!chatMessage.trim()) return;

    setMessages([...messages, { sender: "user", text: chatMessage }]);

    setChatMessage("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "admin",
          text:
            "An administrator has received your message and will update your request shortly.",
        },
      ]);
    }, 1200);
  };

  // ============================
  // FILTER
  // ============================
  const filteredFleet =
    selectedCategory === "All"
      ? fleet
      : fleet.filter((car) => car.category === selectedCategory);

  return (
    <div className="flex h-screen bg-[#EFEFF2] overflow-hidden">

     <NavBar/>
      <main className="flex-1 ml-72 overflow-y-auto p-10">

        {/* HEADER */}
        <header className="flex justify-between items-center mb-10">

          <div>
            <h1 className="text-3xl font-black uppercase italic text-slate-900">
              Welcome Back, {userName}
            </h1>

            <p className="text-xs text-slate-400 uppercase tracking-widest mt-2">
              Luxury Fleet Rental Dashboard
            </p>
          </div>

          <button
            onClick={() => setIsChatOpen(true)}
            className="bg-black text-white px-5 py-3 rounded-xl text-xs uppercase tracking-widest"
          >
            Open Support
          </button>
        </header>

        {/* ===================================================== */}
        {/* HERO */}
        {/* ===================================================== */}
        <section className="grid lg:grid-cols-3 gap-8 mb-12">

          <div className="lg:col-span-2 bg-[#1E2022] rounded-3xl p-10 text-white relative overflow-hidden">

            <span className="text-blue-400 uppercase text-xs tracking-[0.3em] font-black">
              Premium Collection
            </span>

            <h2 className="text-4xl font-black uppercase italic mt-4 mb-4">
              Your Garage Is Active
            </h2>

            <p className="text-slate-300 max-w-xl text-sm leading-relaxed">
              Browse exclusive luxury vehicles and reserve your next
              driving experience instantly.
            </p>

            <button
              onClick={() => navigate("/fleet")}
              className="mt-8 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-xs uppercase tracking-widest font-bold"
            >
              Explore Fleet
            </button>

            <div className="absolute right-[-20px] bottom-[-60px] text-[180px] font-black opacity-5">
              DRIVE
            </div>
          </div>

          {/* QUICK ACTION */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">

            <h3 className="text-sm font-black uppercase tracking-widest mb-4">
              Quick Actions
            </h3>

            <div className="space-y-4">

              <button
                onClick={() => navigate("/documents")}
                className="w-full bg-slate-100 hover:bg-slate-200 py-3 rounded-xl text-xs font-bold uppercase tracking-widest"
              >
                Upload Documents
              </button>

              <button
                onClick={() => navigate("/support")}
                className="w-full bg-blue-50 hover:bg-blue-100 text-blue-600 py-3 rounded-xl text-xs font-bold uppercase tracking-widest"
              >
                Contact Support
              </button>
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* METRICS */}
        {/* ===================================================== */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">

          <MetricCard
            title="Membership"
            value="Elite Tier"
            subtitle="Priority booking enabled"
            icon="🛡️"
          />

          <MetricCard
            title="Wallet Balance"
            value="₹1,50,000"
            subtitle="Available rental credits"
            icon="💳"
          />

          <MetricCard
            title="Trips"
            value="No Active Rentals"
            subtitle="Ready for booking"
            icon="🚘"
          />
        </div>

        {/* ===================================================== */}
        {/* FILTERS */}
        {/* ===================================================== */}
        <div className="flex justify-between items-center mb-8">

          <div>
            <h3 className="text-xl font-black uppercase">
              Available Cars
            </h3>

            <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">
              Luxury Fleet Collection
            </p>
          </div>

          <div className="flex gap-2 bg-slate-200 p-1 rounded-xl">

            {["All", "Sport", "SUV", "GT"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs uppercase font-bold transition ${
                  selectedCategory === cat
                    ? "bg-black text-white"
                    : "text-slate-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ===================================================== */}
        {/* CAR GRID */}
        {/* ===================================================== */}
        <div className="grid md:grid-cols-3 gap-8">

          {filteredFleet.map((car) => (
            <div
              key={car.id}
              onClick={() => navigate(`/car/${car.id}`)}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 cursor-pointer hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >

              <div className="h-52 overflow-hidden relative">

                <img
                  src={car.img}
                  alt={car.name}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4 bg-black/80 text-white px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold">
                  {car.type}
                </div>
              </div>

              <div className="p-6">

                <h4 className="text-lg font-black uppercase">
                  {car.name}
                </h4>

                <p className="text-xs text-slate-400 uppercase tracking-widest mt-1 mb-5">
                  {car.specs}
                </p>

                <div className="flex justify-between items-center">

                  <div>
                    <p className="text-xs text-slate-400 uppercase">
                      Per Day
                    </p>

                    <p className="font-black text-xl">
                      {car.price}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/car/${car.id}`);
                    }}
                    className="bg-black text-white px-4 py-2 rounded-xl text-xs uppercase tracking-widest"
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER */}
        <footer className="mt-20 text-center border-t border-slate-300 pt-8">
          <p className="text-[10px] uppercase tracking-[0.4em] text-slate-400 font-bold">
            Car Rental Infrastructure © 2026
          </p>
        </footer>
      </main>

      {/* ===================================================== */}
      {/* CHAT PANEL */}
      {/* ===================================================== */}
      <div
        className={`fixed top-0 right-0 h-screen w-96 bg-white shadow-2xl border-l border-slate-200 z-[100] transform transition-transform duration-500 ${
          isChatOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >

        {/* CHAT HEADER */}
        <div className="p-6 border-b border-slate-200 flex justify-between items-center">

          <div>
            <h3 className="text-sm font-black uppercase tracking-widest">
              Support Chat
            </h3>

            <p className="text-[10px] text-green-500 uppercase tracking-widest mt-1">
              Admin Connected
            </p>
          </div>

          <button
            onClick={() => setIsChatOpen(false)}
            className="w-8 h-8 bg-slate-100 rounded-full"
          >
            ✕
          </button>
        </div>

        {/* MESSAGES */}
        <div className="p-4 space-y-4 h-[calc(100vh-140px)] overflow-y-auto bg-slate-50">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                msg.sender === "user"
                  ? "items-end"
                  : "items-start"
              }`}
            >

              <div
                className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  msg.sender === "user"
                    ? "bg-black text-white"
                    : "bg-white border border-slate-200"
                }`}
              >
                {msg.text}
              </div>

              <img
                src={msg.sender === "user" ? userImg : adminImg}
                alt="avatar"
                className="w-5 h-5 rounded-full mt-1"
              />
            </div>
          ))}
        </div>

        {/* INPUT */}
        <form
          onSubmit={handleSendMessage}
          className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 flex gap-2"
        >

          <input
            type="text"
            value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
            placeholder="Type message..."
            className="flex-1 border border-slate-300 rounded-xl px-4 py-3 text-sm outline-none"
          />

          <button
            type="submit"
            className="bg-black text-white px-5 rounded-xl text-xs uppercase tracking-widest"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

// =====================================================
// SIDEBAR ITEM
// =====================================================
const SidebarItem = ({
  label,
  icon,
  active,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-4 px-5 py-4 rounded-xl cursor-pointer transition-all ${
        active
          ? "bg-white text-black font-black"
          : "text-slate-400 hover:bg-white/5 hover:text-white"
      }`}
    >
      <span>{icon}</span>

      <span className="text-xs uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
};

// =====================================================
// METRIC CARD
// =====================================================
const MetricCard = ({
  title,
  value,
  subtitle,
  icon,
}) => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex justify-between">

      <div>
        <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">
          {title}
        </p>

        <h3 className="text-2xl font-black mt-2">
          {value}
        </h3>

        <p className="text-xs text-slate-400 mt-2">
          {subtitle}
        </p>
      </div>

      <div className="text-3xl">
        {icon}
      </div>
    </div>
  );
};

export default FleetDashboard;