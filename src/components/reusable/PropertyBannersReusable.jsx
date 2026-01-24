import React from "react";
import banimg from "../../assets/image/abbanimg.png";
import { icons } from "../helpers/IconProvider";

const PropertyBannersReusable = ({ title, pera, peratwo }) => {
  return (
    <div className="flex flex-col lg:flex-row items-center">
      
      {/* LEFT CONTENT */}
      <div className="w-full lg:w-1/2">
        <div className="pt-[160px] pb-[100px] lg:pt-[340px] lg:pb-[180px] text-center lg:text-left">
          <h1 className="lg:text-[48px] text-[34px] font-bold text-[#0A2C3D] font-poppins_sans">
            {title}
          </h1>

          <div className="flex items-center justify-center lg:justify-start gap-2">
            <span>
              <icons.FaHome size={18} color="red" />
            </span>
            <p className="font-Nunito_sans text-[18px] font-normal flex items-center gap-2">
              {pera} <icons.FaGreaterThan size={14} /> {peratwo}
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="w-full lg:w-1/2 lg:pl-50">
        <picture>
          <img
            className="max-w-full mx-auto"
            src={banimg}
            alt="banner"
          />
        </picture>
      </div>
    </div>
  );
};

export default PropertyBannersReusable;
