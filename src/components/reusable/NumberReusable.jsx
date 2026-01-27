import React from 'react';

const NumberReusable = ({ num, pera, img }) => {
  return (
    <div className="flex justify-center px-2 sm:px-4 md:px-6">
      <div
        className="
          bg-white shadow-lg rounded-xl
          w-full max-w-xs sm:max-w-sm md:max-w-md
          h-auto sm:h-[335px]
          flex flex-col items-center justify-center
          mt-6 p-5
          transition-transform duration-300
          hover:-translate-y-2
        "
      >
        {/* Image */}
        <div className="flex justify-center pt-4">
          <picture>
            <img
              src={img}
              alt={pera}
              className="w-20 sm:w-24 md:w-28 h-auto object-contain"
            />
          </picture>
        </div>

        {/* Number */}
        <span className="flex justify-center pt-6 mb-2 font-poppins_sans font-bold text-[36px] sm:text-[42px] md:text-[48px]">
          {num}
        </span>

        {/* Text */}
        <p className="font-Nunito_sans font-bold text-[14px] sm:text-[16px] md:text-[18px] flex justify-center text-center">
          {pera}
        </p>
      </div>
    </div>
  );
};

export default NumberReusable;
