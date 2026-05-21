import React, { use } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../provider/AuthProvider';

const Register = () => {
  const { createUser } = use(AuthContext);
  const handleRegister = (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;

    const photo = form.photo.value;

    const email = form.email.value;

    const password = form.password.value;

    console.log({ name, photo, email, password });

    createUser(email, password)
      .then((result) => {
        const user = result.user;

        console.log(user);
      })

      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorMessage);
      });
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 px-4 py-10">
      <fieldset className="fieldset w-full max-w-md bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-center mb-8">Create Account</h2>
        <form onSubmit={handleRegister}>
          {/* Name */}
          <label className="label text-base font-medium">Your Name</label>

          <input
            name="name"
            type="text"
            className="input input-bordered w-full mb-4"
            placeholder="Enter your name"
            required
          />

          {/* Photo URL */}
          <label className="label text-base font-medium">Photo URL</label>

          <input
            name="photo"
            type="text"
            className="input input-bordered w-full mb-4"
            placeholder="Enter photo URL"
            required
          />

          {/* Email */}
          <label className="label text-base font-medium">Email Address</label>

          <input
            name="email"
            type="email"
            className="input input-bordered w-full mb-4"
            placeholder="Enter your email"
            required
          />

          {/* Password */}
          <label className="label text-base font-medium">Password</label>

          <input
            name="password"
            type="password"
            className="input input-bordered w-full mb-2"
            placeholder="Enter your password"
            required
          />

          {/* Terms & Conditions */}
          <label className="label cursor-pointer justify-start gap-3 mb-6">
            <input type="checkbox" className="checkbox checkbox-neutral" />

            <span className="text-sm">I agree to the Terms & Conditions</span>
          </label>

          {/* Register Button */}
          <button
            type="submit"
            className="btn btn-neutral w-full rounded-xl text-lg mb-5"
          >
            Register
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm">
          Already have an account?{' '}
          <Link
            to="/auth/login"
            className="text-blue-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </fieldset>
    </div>
  );
};

export default Register;
