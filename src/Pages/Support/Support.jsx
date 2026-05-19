import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.svg";
import NavBar from "../../Components/NavBar";

const Support = () => {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([
    {
      sender: "user",
      text: "Hello, I need help with my current car rental. I didn’t receive any notification regarding my payment.",
      time: "10:15 AM",
    },
    {
      sender: "admin",
      text: "Hi, I am sorry to hear that. Let me assist you. Can you please provide the booking ID?",
      time: "10:15 AM",
    },
    {
      sender: "user",
      text: "Sure, My booking ID is 1234",
      time: "10:15 AM",
    },
    {
      sender: "admin",
      text: "Thank you, let me check the details. Please give me a moment.",
      time: "10:15 AM",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMsg = {
      sender: "user",
      text: input,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages([...messages, newMsg]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "admin",
          text: "Our team is checking your request. Please wait a moment.",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }, 1000);
  };

 return (
  <div className="flex min-h-screen bg-[#F4F6F9]">

    {/* SIDEBAR */}
    <NavBar />

    {/* MAIN CONTENT */}
    <div className="flex-1 ml-72 p-10">

      {/* HEADER */}
      <h1 className="text-3xl font-black mb-2">
        SUPPORT
      </h1>

      <p className="text-gray-500 text-sm mb-8">
        Chat with our support team regarding any issues or questions 😊
      </p>

      {/* CHAT BOX */}
      <div className="bg-white rounded-3xl shadow-lg p-8 space-y-6 min-h-[80vh] flex flex-col">

        {/* MESSAGES */}
        <div className="flex-1 space-y-6 overflow-y-auto">

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`flex items-start gap-3 max-w-md ${
                  msg.sender === "user"
                    ? "flex-row-reverse"
                    : "flex-row"
                }`}
              >

                {/* AVATAR */}
                <img
                  src={
                    msg.sender === "user"
                      ? "https://i.pravatar.cc/40?img=3"
                      : "https://i.pravatar.cc/40?img=5"
                  }
                  alt="avatar"
                  className="w-10 h-10 rounded-full"
                />

                {/* MESSAGE */}
                <div
                  className={`px-5 py-4 rounded-2xl text-sm shadow ${
                    msg.sender === "user"
                      ? "bg-black text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  <div className="text-xs font-semibold mb-1">
                    {msg.sender === "user"
                      ? "You"
                      : "Support"}

                    <span className="ml-2 opacity-70 font-normal">
                      {msg.time}
                    </span>
                  </div>

                  <p>{msg.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER */}
        <div className="border-t pt-5">

          <p className="text-xs text-gray-400 mb-4 text-center">
            Typical replies in few minutes...
          </p>

          {/* INPUT */}
          <div className="flex items-center gap-3">

            <input
              type="text"
              placeholder="Type your message..."
              className="flex-1 px-5 py-4 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-black"
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
            />

            <button
              onClick={sendMessage}
              className="bg-black text-white px-6 py-4 rounded-2xl hover:bg-gray-800 transition"
            >
              Send
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>
);
};

export default Support;