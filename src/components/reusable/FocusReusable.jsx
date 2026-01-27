import React from 'react';
import { icons } from '../helpers/IconProvider';

const FocusReusable = ({ title, img }) => {
  return (
    <div className="flex justify-center px-4">
      <div className="bg-white shadow-lg rounded-xl text-center mt-10 p-5 w-full max-w-sm sm:max-w-md md:max-w-lg transition duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500">
        
        {/* Image */}
        <div className="flex justify-center mb-4">
          <img src={img} alt={title} className="object-contain h-40 sm:h-48 md:h-52" />
        </div>

        {/* Title */}
        <h4 className="text-2xl sm:text-3xl md:text-4xl font-poppins_sans font-bold pt-3 pb-4 break-words">
          {title}
        </h4>

        {/* Description */}
        <p className="font-Nunito_sans font-normal text-[14px] sm:text-[16px] text-[#5C727D] pb-6">
          Over 1 million+ homes for sale available on the website, we can match you with a house you will want to call home.
        </p>

        {/* Action Link */}
        <div className="flex items-center justify-center">
          <a
            className="flex items-center gap-2 font-Nunito_sans font-normal text-[16px] sm:text-[18px] text-[#FF5A3C] hover:underline"
            href="#"
          >
            Find A Home <icons.FaArrowRightLong />
          </a>
        </div>
      </div>
    </div>
  );
};

export default FocusReusable;
