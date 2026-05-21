import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 px-4">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center mb-8">
          Login Your Account
        </h2>

        {/* Email */}
        <div className="mb-5">
          <label className="block mb-2 font-medium">Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            className="input input-bordered w-full"
          />
        </div>

        {/* Password */}
        <div className="mb-2">
          <label className="block mb-2 font-medium">Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            className="input input-bordered w-full"
          />
        </div>

        {/* Forgot Password */}
        <div className="text-right mb-6">
          <Link
            to="/forgot-password"
            className="text-sm text-blue-600 hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        {/* Login Button */}
        <button className="btn btn-neutral w-full rounded-xl text-lg mb-5">
          Login
        </button>

        {/* Register */}
        <p className="text-center text-sm">
          Don't have an account?{' '}
          <Link
            to="/auth/register"
            className="text-red-500 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
