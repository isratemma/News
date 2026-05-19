import React from 'react';
import logo from '../assets/assets/logo.png';
import { format } from 'date-fns';

const Header = () => {
  return (
    <div className="flex justify-center flex-col items-center gap-3">
      <img src={logo} alt=""></img>
      <p className="text-accent text-black text-gray-400">
        Journalism Without Fear or Favour
      </p>
      <p className='text-semibold mt-0 '>{format(new Date(), 'EEEE ,MMMM MM, yyyy')}</p>
    </div>
  );
};

export default Header;
