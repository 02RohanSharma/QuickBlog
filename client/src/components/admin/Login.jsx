import React, { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleClick = async (e) => {
    e.preventDefault();
  };

  return (
    <div className="my-20 w-56 sm:w-80 m-auto flex flex-col gap-5 sm:gap-10 p-5 border border-primary/20 shadow-lg shadow-primary/10 rounded-lg">
      <div className="text-center">
        <h4 className="text-lg sm:text-2xl font-semibold text-primary">
          Admin <span className="text-black">Login</span>
        </h4>
        <p className="text-xs sm:text-sm text-gray-500">
          Enter your credentials to access your admin pannel
        </p>
      </div>

      <div>
        <form
          onClick={handleClick}
          className="flex flex-col gap-2 text-xs sm:text-sm"
        >
          <label htmlFor="email" className="text-gray-700">
            Email
          </label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            id="email"
            placeholder="your email id"
            className="px-2 outline-none border-b border-gray-300 py-1"
            required
          />

          <label htmlFor="password" className="text-gray-700 mt-5">
            Password
          </label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
            id="password"
            placeholder="your password"
            className="px-2 outline-none border-b border-gray-300 py-1"
            required
          />
          <button
            type="submit"
            className="w-full bg-primary text-white rounded mt-2 py-2 active:scale-95 transition-all cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
