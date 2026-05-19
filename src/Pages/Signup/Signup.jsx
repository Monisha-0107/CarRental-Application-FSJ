import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate

const SignUpForm = () => {
  const navigate = useNavigate(); // 2. Initialize navigate function

  // Function to handle the actual redirect
  const handleNavigation = (e) => {
    e.preventDefault();
    // In a real app, you'd save user data here
    navigate('/dashboard'); // 3. This matches your Route path in App.jsx
  };

  const googleIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Cpath fill='%23EA4335' d='M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z'/%3E%3Cpath fill='%234285F4' d='M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z'/%3E%3Cpath fill='%23FBBC05' d='M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24s.92 7.54 2.56 10.78l7.97-6.19z'/%3E%3Cpath fill='%2334A853' d='M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z'/%3E%3Cpath fill='none' d='M0 0h48v48H0z'/%3E%3C/svg%3E";

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-no-repeat fixed inset-0 font-sans p-4"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1603577372314-711ba0d53cd5?q=80&w=2000')" }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>

      <div className="relative z-10 w-full max-w-[420px] p-8 rounded-[40px] bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl mx-4">
        
        {/* Google Button with navigation added */}
        <button 
          onClick={handleNavigation}
          className="flex items-center justify-center w-[85%] mx-auto py-2.5 mb-8 bg-white/90 text-gray-800 font-bold rounded-full hover:bg-white transition-all text-sm shadow-md"
        >
          <img src={googleIcon} alt="Google" className="w-5 h-5 mr-3" />
          Sign up with google
        </button>

        {/* Added onSubmit to the form */}
        <form className="space-y-4" onSubmit={handleNavigation}>
          <div className="text-left">
            <label className="block text-black font-extrabold text-sm mb-1 ml-4">👤 Full Name:</label>
            <input 
              required
              type="text" 
              placeholder="Full Name" 
              className="w-full px-6 py-3 rounded-full bg-[#bdbebd]/90 text-gray-900 placeholder-gray-600 outline-none border-none shadow-inner"
            />
          </div>

          <div className="text-left">
            <label className="block text-black font-extrabold text-sm mb-1 ml-4">📧 Email Address:</label>
            <input 
              required
              type="email" 
              placeholder="Email Address" 
              className="w-full px-6 py-3 rounded-full bg-[#bdbebd]/90 text-gray-900 placeholder-gray-600 outline-none border-none shadow-inner"
            />
          </div>

          <div className="text-left">
            <label className="block text-black font-extrabold text-sm mb-1 ml-4">✏️ Password:</label>
            <input 
              required
              type="password" 
              placeholder="••••••" 
              className="w-full px-6 py-3 rounded-full bg-[#bdbebd]/90 text-gray-900 placeholder-gray-600 outline-none border-none shadow-inner"
            />
          </div>

          <div className="text-left">
            <label className="block text-black font-extrabold text-sm mb-1 ml-4">✏️ Confirm password:</label>
            <input 
              required
              type="password" 
              placeholder="•••••" 
              className="w-full px-6 py-3 rounded-full bg-[#bdbebd]/90 text-gray-900 placeholder-gray-600 outline-none border-none shadow-inner"
            />
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] text-gray-900 py-2 font-semibold">
            <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-900" />
            <span>
              I agree to the <span className="text-blue-900 font-black cursor-pointer">Terms of Service</span> and <span className="text-blue-900 font-black cursor-pointer">Privacy Policy</span>
            </span>
          </div>

          <div className="flex justify-center">
            {/* type="submit" ensures the form triggers handleNavigation */}
            <button type="submit" className="w-[180px] py-3 bg-[#111] text-white font-bold rounded-full hover:bg-black transition-all shadow-xl text-sm tracking-widest uppercase">
              SIGN UP
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-[15px] font-bold text-black">
          Already have account ? <span onClick={() => navigate('/')} className="text-blue-800 cursor-pointer hover:underline">Sign in</span>
        </p>
      </div>
    </div>
  );
};

export default SignUpForm;