import React from 'react';
import { FaGoogle, FaGithub, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const SocialLogin = () => {
  return (
    <div className="flex flex-col gap-6">

      {/* Login With */}
      <div>
        <h2 className="font-bold text-lg mb-3">Login With</h2>
        <div className="flex flex-col gap-2">
          <button className="btn btn-outline w-full text-red-400">
            <FaGoogle className='text-blue-500'/>
            Login with Google
          </button>
          <button className="btn btn-outline w-full">
            <FaGithub /> Login with Github
          </button>
        </div>
      </div>

      {/* Find Us On */}
      <div>
        <h2 className="font-bold text-lg mb-3">Find Us On</h2>
        <div className="border rounded-lg overflow-hidden">
          <button className="flex items-center gap-3 w-full px-4 py-3 hover:bg-base-200 border-b">
            <FaFacebook className="text-blue-600 text-xl" /> Facebook
          </button>
          <button className="flex items-center gap-3 w-full px-4 py-3 hover:bg-base-200 border-b">
            <FaTwitter className="text-sky-500 text-xl" /> Twitter
          </button>
          <button className="flex items-center gap-3 w-full px-4 py-3 hover:bg-base-200">
            <FaInstagram className="text-pink-500 text-xl" /> Instagram
          </button>
        </div>
      </div>

    </div>
  );
};

export default SocialLogin;
