import React from 'react';
import { icons } from '../helpers/IconProvider';

const ListingResuable = ({ title, img }) => {
  return (
    <div className="flex justify-center px-2 sm:px-4 md:px-6">
      <div
        className="
          group relative bg-white shadow-lg rounded-xl
          w-full max-w-xs sm:max-w-sm md:max-w-md
          mt-6 p-5
          transition-transform duration-300
          hover:-translate-y-2 hover:bg-[#FF5A3C]
        "
      >
        {/* Image */}
        <picture>
          <img
            src={img}
            alt={title}
            className="
              mx-auto object-contain
              w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32
              transition duration-300
              group-hover:brightness-0 group-hover:invert
            "
          />
        </picture>

        {/* Title */}
        <h4
          className="
            font-Nunito_sans font-bold mt-4
            text-[16px] sm:text-[18px] md:text-[20px]
            transition-colors duration-300
            group-hover:text-white
          "
        >
          {title}
        </h4>

        {/* Arrow Icon */}
        <div
          className="
            absolute -bottom-4 left-1/2 -translate-x-1/2
            flex items-center justify-center
            w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white
            shadow transition-colors duration-300
            group-hover:bg-white
          "
        >
          <icons.FaArrowRightLong
            size={18}
            className="group-hover:text-[#FF5A3C]"
          />
        </div>
      </div>
    </div>
  );
};

export default ListingResuable;
