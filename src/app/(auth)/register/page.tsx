"use client";

import { useState } from "react";
import { registerUser } from "@/lib/api/auth";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleRegister(e: any) {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const user = await registerUser(email, password, name);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-900">
      <form
        onSubmit={handleRegister}
        className="
          p-8 md:p-10 bg-gray-800 dark:bg-gray-800/80 
          rounded-xl shadow-2xl border border-gray-700/50 
          max-w-md w-full space-y-6 
          transition-all duration-300
        "
      >
        <h1 className="text-3xl font-bold text-gray-50 text-center tracking-wide">
          Create Your Account
        </h1>
        <p className="text-sm text-gray-400 text-center">
          Join us and start managing your data today.
        </p>

        {/* Error Message Themed */}
        {error && (
          <div className="p-3 text-sm text-red-400 bg-red-900/40 rounded-lg border border-red-700">
            {error}
          </div>
        )}

        {/* Name Input */}
        <input
          type="text"
          className="
            w-full p-3 border border-gray-700 rounded-lg 
            bg-gray-700/50 text-gray-50 placeholder-gray-400 
            focus:outline-none focus:ring-2 focus:ring-blue-500 
            transition duration-200
          "
          placeholder="Full Name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Email Input */}
        <input
          type="email"
          className="
            w-full p-3 border border-gray-700 rounded-lg 
            bg-gray-700/50 text-gray-50 placeholder-gray-400 
            focus:outline-none focus:ring-2 focus:ring-blue-500 
            transition duration-200
          "
          placeholder="Email address"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password Input */}
        <input
          type="password"
          className="
            w-full p-3 border border-gray-700 rounded-lg 
            bg-gray-700/50 text-gray-50 placeholder-gray-400 
            focus:outline-none focus:ring-2 focus:ring-blue-500 
            transition duration-200
          "
          placeholder="Password (min 6 characters)"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Register Button Themed */}
        <button
          type="submit"
          disabled={isLoading}
          className={`
            w-full p-3 font-semibold rounded-lg 
            transition-all duration-300 transform 
            ${isLoading
              ? 'bg-blue-800 cursor-not-allowed opacity-75 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30'
            }
          `}
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              {/* Simple inline spinning loader */}
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Creating Account...
            </div>
          ) : (
            "Register"
          )}
        </button>

        {/* Login Link Themed */}
        <p className="text-sm text-gray-400 text-center pt-2">
          Already have an account?{" "}
          <a href="/login" className="text-blue-500 hover:text-blue-400 font-medium transition ml-1">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}
