import React from 'react';
import SocialLogin from './SocialLogin';
import Qzone from '../Qzone';

const RightAside = () => {
  return (
    <div className="flex flex-col gap-5 p-3">
      <SocialLogin></SocialLogin>
      <Qzone></Qzone>
    </div>
  );
};

export default RightAside;
