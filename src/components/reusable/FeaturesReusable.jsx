import React from "react";
import { icons } from "../helpers/IconProvider";

const FeaturesReusable = ({ nam, title, img, photo }) => {
  return (
    <div className="">
      <div className="">
        <div className=" bg-white  shadow ">
          <div className="">
            <picture>
              <img className=" object-cover" src={img} alt="" />
            </picture>
          </div>
          <div className=" p-4">
            <span className="text-[18px] font-poppins_sans font-medium text-[#FF5A3C] ">
              $ 349,00/Month
            </span>
            <h3 className="text-[22px] font-poppins_sans font-bold pt-1.5 pb-4.5">
              {title}
            </h3>
            <p className="font-Nunito_sans text-[13px] font-normal w-[259px]">
              Beautiful Huge 1 Family House In Heart Of Westbury. Newly
              Renovated With New Wood
            </p>

            <div className="flex pt-1.5 pb-7  gap-4">
              <div className="border-r-2 border-gray-400 w-[100px]">
                <span className=" gap-1 flex items-center text-[16px] font-poppins_sans font-medium">
                  3<icons.LiaBedSolid size={20} />
                </span>
                <h4 className="font-Nunito_sans text-[14px] py-2 font-bold  ">
                  Beedrooms
                </h4>
              </div>
              <div className="border-r-2 border-gray-400 w-[100px]">
                <span className=" gap-1 flex items-center text-[16px] font-poppins_sans font-medium">
                  2<icons.PiBathtub size={20} />
                </span>
                <h4 className="font-Nunito_sans text-[14px] py-2 font-bold  ">
                  Bathrooms
                </h4>
              </div>
              <div className=" w-[100px]">
                <span className=" gap-1 flex items-center text-[16px] font-poppins_sans font-medium">
                  3450
                  <icons.BsBoxArrowUpRight size={20} />
                </span>
                <h4 className="font-Nunito_sans text-[14px] py-2 font-bold  ">
                  Squre Ft
                </h4>
              </div>
            </div>
            <div className=" flex justify-between">
              <div className="flex items-center gap-3">
                <picture>
                  <img src={photo} alt="" />
                </picture>
                <div className="">
                  <h4>{nam}</h4>
                  <p>Estate Agents</p>
                </div>
              </div>
              <div className=" gap-4 items-center flex">
                <div className="shadow p-3">
                  <icons.BsArrowsAngleContract size={16} />
                </div>

                <div className="shadow p-2 ">
                  <icons.FaRegHeart size={22} color="red" />
                </div>
                <div className="shadow p-3">
                  {" "}
                  <icons.FaPlus size={18} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesReusable;
