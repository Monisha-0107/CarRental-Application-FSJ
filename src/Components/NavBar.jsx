import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const userName = "Varsha";

  const adminImg =
    "https://i.pravatar.cc/100?img=12";

  // =========================
  // MENU ITEMS
  // =========================
  const menuItems = [
    {
      label: "Dashboard",
      icon: "🏠",
      path: "/dashboard",
    },
    {
      label: "Booking Vehicle",
      icon: "🚘",
      path: "/fleet",
    },
    {
      label: "Documents",
      icon: "📄",
      path: "/documents",
    },
    {
      label: "Notifications",
      icon: "🔔",
      path: "/notifications",
    },
    {
      label: "Support",
      icon: "💬",
      path: "/support",
    },
  ];

  // =========================
  // LOGOUT
  // =========================
  const handleLogout = () => {
    navigate("/");
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-[#1E2022] text-white flex flex-col shadow-2xl z-50">

      {/* LOGO */}
      <div className="p-8 border-b border-white/5">
        <h2 className="text-xl font-black tracking-[0.3em] uppercase">
          CAR
          <span className="text-blue-400 font-light ml-1">
            DRIVES
          </span>
        </h2>
      </div>

      {/* MENU */}
      <nav className="mt-8 px-4 space-y-2 flex-1">

        {menuItems.map((item) => (
          <SidebarItem
            key={item.label}
            label={item.label}
            icon={item.icon}
            active={location.pathname === item.path}
            onClick={() => navigate(item.path)}
          />
        ))}
      </nav>

      {/* PROFILE */}
      <div className="p-6 border-t border-white/5 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <img
            src={adminImg}
            alt="user"
            className="w-11 h-11 rounded-full object-cover"
          />

          <div>
            <p className="text-xs font-bold uppercase tracking-wide">
              {userName}
            </p>

            <p className="text-[10px] text-slate-400">
              Premium Member
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="text-red-400 text-xs hover:text-red-300 transition"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

// =========================
// SIDEBAR ITEM
// =========================
const SidebarItem = ({
  label,
  icon,
  active,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-5 px-6 py-4 rounded-2xl cursor-pointer transition-all duration-300 ${
        active
          ? "bg-white text-black font-black shadow-lg"
          : "text-slate-400 hover:bg-white/5 hover:text-white"
      }`}
    >
      <span className="text-xl">
        {icon}
      </span>

      <span className="text-sm uppercase tracking-[0.18em]">
        {label}
      </span>
    </div>
  );
};

export default NavBar;