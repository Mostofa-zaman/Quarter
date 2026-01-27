import React from "react";
import banimg from "../../assets/image/abbanimg.png";
import { icons } from "../helpers/IconProvider";

const PropertyBannersReusable = ({ title, pera, peratwo }) => {
  return (
    <div className="flex flex-col lg:flex-row items-center w-full">
      
      {/* LEFT CONTENT */}
      <div className="w-full lg:w-1/2 px-4 lg:px-12">
        <div className="pt-[120px] pb-[80px] lg:pt-[200px] lg:pb-[140px] text-center lg:text-left">
          <h1 className="text-[34px] lg:text-[48px] font-bold text-[#0A2C3D] font-poppins_sans leading-tight">
            {title}
          </h1>

          <div className="flex items-center justify-center lg:justify-start gap-2 mt-4">
            <span>
              <icons.FaHome size={18} color="red" />
            </span>
            <p className="font-Nunito_sans text-[16px] sm:text-[18px] font-normal flex items-center gap-2">
              {pera} <icons.FaGreaterThan size={14} /> {peratwo}
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="w-full lg:w-1/2 px-4 lg:pl-12 mt-6 lg:mt-0">
        <picture>
          <img
            className="max-w-full mx-auto lg:mx-0"
            src={banimg}
            alt="banner"
          />
        </picture>
      </div>
    </div>
  );
};

export default PropertyBannersReusable;
