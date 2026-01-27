import React from "react";
import { icons } from "../helpers/IconProvider";

const FeaturesReusable = ({ nam, title, img, photo }) => {
  return (
    <div className="flex justify-center px-4 mb-6">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-md overflow-hidden">
        
        {/* Image */}
        <div className="h-64 w-full overflow-hidden">
          <img
            src={img}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Price */}
          <span className="text-[18px] font-poppins_sans font-medium text-[#FF5A3C]">
            $ 349,00/Month
          </span>

          {/* Title */}
          <h3 className="text-[22px] font-poppins_sans font-bold pt-1.5 pb-2 break-words">
            {title}
          </h3>

          {/* Description */}
          <p className="font-Nunito_sans text-[14px] text-gray-600 mb-4">
            Beautiful Huge 1 Family House In Heart Of Westbury. Newly Renovated With New Wood
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-4 sm:gap-6 mb-4">
            <div className="flex items-center gap-2 flex-1 min-w-[80px] border-r border-gray-300 pr-2">
              <span className="flex items-center gap-1 font-poppins_sans font-medium text-[16px]">
                3<icons.LiaBedSolid size={18} />
              </span>
              <h4 className="font-Nunito_sans text-[14px] font-bold">Bedrooms</h4>
            </div>
            <div className="flex items-center gap-1 flex-1 min-w-[80px] border-r border-gray-300 pr-2">
              <span className="flex items-center gap-1 font-poppins_sans font-medium text-[16px]">
                2<icons.PiBathtub size={18} />
              </span>
              <h4 className="font-Nunito_sans text-[14px] font-bold">Bathrooms</h4>
            </div>
            <div className="flex items-center gap-1 flex-1 min-w-[80px]">
              <span className="flex items-center gap-1 font-poppins_sans font-medium text-[16px]">
                3450<icons.BsBoxArrowUpRight size={18} />
              </span>
              <h4 className="font-Nunito_sans text-[14px] font-bold">Sq Ft</h4>
            </div>
          </div>

          {/* Agent & Icons */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* Agent */}
            <div className="flex items-center gap-3">
              <img src={photo} alt="" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h4 className="font-poppins_sans font-semibold text-gray-900">{nam}</h4>
                <p className="font-Nunito_sans text-gray-500 text-sm">Estate Agents</p>
              </div>
            </div>

            {/* Action Icons */}
            <div className="flex gap-3 mt-2 sm:mt-0">
              <div className="shadow p-2 rounded cursor-pointer hover:bg-gray-100">
                <icons.BsArrowsAngleContract size={16} />
              </div>
              <div className="shadow p-2 rounded cursor-pointer hover:bg-gray-100">
                <icons.FaRegHeart size={20} color="red" />
              </div>
              <div className="shadow p-2 rounded cursor-pointer hover:bg-gray-100">
                <icons.FaPlus size={18} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FeaturesReusable;
