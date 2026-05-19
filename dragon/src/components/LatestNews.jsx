import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
  return (
    <div className="flex items-center gap-5 bg-base-200 p-3">
      <p className="text-base-100 bg-secondary px-3 py-2 ">Latest</p>
      <Marquee className="" pauseOnHover={true}>
        <p className="font-semibold">
          Hey Welcome to our website.It is truly remarkable to see how the
          community has rallied together," said Sarah Ahmed, a local volunteer.
          "This is exactly the kind of momentum we have been waiting for
        </p>
      </Marquee>
    </div>
  );
};

export default LatestNews;