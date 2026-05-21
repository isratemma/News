import React, { use } from 'react';
import { NavLink, Link } from 'react-router-dom';
import userIcon from '../assets/assets/user.png';
import { AuthContext } from '../../../node_modules/@grpc/grpc-js/build/src/auth-context.d';
const {user}= use (AuthContext)
const Navbar = () => {
  return (
    <div className="flex justify-between items-center">
      <div className="">{ user && user.email}</div>
      <div className="nav flex gap-5 text-gray-400 ">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/">About</NavLink>
        <NavLink to="/">Career</NavLink>
      </div>
      <div className="login-btn flex gap-3">
        <img src={userIcon} alt="" />
        <Link to="/auth/login" className="btn btn-primary px-10">
          Login
        </Link>
      </div>
    </div>
  );
};
export default Navbar;
