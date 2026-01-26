import React from "react";
import Container from "../CommonComponents/Container";
import { icons } from "../helpers/IconProvider";
import { FaSearch } from "react-icons/fa";
import PropertyListReusable from "../reusable/PropertyListReusable";

const PropertyListInformation = () => {
  return (
    <section className="pb-24 md:pb-[200px]">
      <Container>

        {/* ===== Header ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 pb-10 gap-6">
          <div className="pt-10 md:pt-20">
            <h2 className="text-[22px] font-poppins_sans font-bold">
              Advance Information
            </h2>
            <p className="font-Nunito_sans text-[12px]">
              About 9,620 results (0.62 seconds)
            </p>
          </div>

          <div className="pt-4 md:pt-20 flex flex-wrap md:flex-nowrap gap-4 md:gap-8 md:justify-end items-center">
            <div className="flex items-center gap-2">
              <p>Per Page:</p>
              <select className="px-2 py-2 outline-0 border-2">
                <option>12</option>
                <option>16</option>
                <option>14</option>
                <option>18</option>
                <option>20</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <p>Sort By:</p>
              <select className="px-2 py-2 outline-0 border-2">
                <option>Best Match</option>
                <option>Low Price</option>
                <option>High Price</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              <icons.FaSliders />
              <icons.FaSliders />
            </div>
          </div>
        </div>

        {/* ===== Main Grid ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-[30%_68%] gap-6">

          {/* ===== Sidebar ===== */}
          <div className="shadow p-4 h-fit">
             <div className=" shadow p-4 h-fit ">
              <div className="flex justify-between border-b   ">
                <div className="">
                  <h3 className="font-poppins_sans font-bold text-[16px] ">
                    Property Type
                  </h3>
                  <h5 className="flex pb-3.5 pt-4  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    House
                  </h5>
                  <h5 className="flex  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Apartment
                  </h5>
                  <h5 className="flex pt-3.5 pb-3.5  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Single Family
                  </h5>
                  <h5 className="flex   items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Office Villa
                  </h5>
                  <h5 className="flex  pt-3.5 pb-3.5 items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Luxary Home
                  </h5>
                  <h5 className="flex   items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Studio
                  </h5>
                </div>
                <div className="flex gap-4">
                  <div className="pt-10">
                    <h6 className="font-poppins_sans font-normal text-[14px]">
                      3,924
                    </h6>
                    <h6 className="pt-3.5 pb-3.5  font-poppins_sans font-normal text-[14px]">
                      3,610
                    </h6>
                    <h6 className=" font-poppins_sans font-normal text-[14px]">
                      2,912
                    </h6>
                    <h6 className="pt-3.5 pb-3.5 font-poppins_sans font-normal text-[14px]">
                      2,687
                    </h6>
                    <h6 className="  font-poppins_sans font-normal text-[14px]">
                      1,853
                    </h6>
                    <h6 className="pt-3.5 pb-8 font-poppins_sans font-normal text-[14px]">
                      893
                    </h6>
                  </div>
                  <div className="bg-[#ff00003a] h-[203px]  relative  mt-8">
                    <icons.MdKeyboardArrowDown
                      size={20}
                      className="absolute -top-8 -right-1"
                    />
                    3
                    <data className=" bg-[#ff0000c7] h-10 absolute  right-0">
                      3
                    </data>
                  </div>
                </div>
              </div>
              <div className="flex justify-between border-b pt-8 ">
                <div className="">
                  <h3 className="font-poppins_sans font-bold text-[16px] ">
                    Amenities
                  </h3>
                  <h5 className="flex pb-3.5 pt-4  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Dishwasher
                  </h5>
                  <h5 className="flex  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Floor Coverings
                  </h5>
                  <h5 className="flex pt-3.5 pb-3.5  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Internet
                  </h5>
                  <h5 className="flex   items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Build Wardrobes
                  </h5>
                  <h5 className="flex  pt-3.5 pb-3.5 items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Supermarket
                  </h5>
                  <h5 className="flex   items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Kids Zone
                  </h5>
                </div>
                <div className="flex gap-4">
                  <div className="pt-10">
                    <h6 className="font-poppins_sans font-normal text-[14px]">
                      3,924
                    </h6>
                    <h6 className="pt-3.5 pb-3.5  font-poppins_sans font-normal text-[14px]">
                      3,610
                    </h6>
                    <h6 className=" font-poppins_sans font-normal text-[14px]">
                      2,912
                    </h6>
                    <h6 className="pt-3.5 pb-3.5 font-poppins_sans font-normal text-[14px]">
                      2,687
                    </h6>
                    <h6 className="  font-poppins_sans font-normal text-[14px]">
                      1,853
                    </h6>
                    <h6 className="pt-3.5 pb-8 font-poppins_sans font-normal text-[14px]">
                      893
                    </h6>
                  </div>
                  <div className="bg-[#ff00003a] h-[203px]  relative  mt-8">
                    <icons.MdKeyboardArrowDown
                      size={20}
                      className="absolute -top-8 -right-1"
                    />
                    3
                    <data className=" bg-[#ff0000c7] h-10 absolute  right-0">
                      3
                    </data>
                  </div>
                </div>
              </div>
              <div className="flex justify-between border-b  pt-8 ">
                <div className="">
                  <h3 className="font-poppins_sans font-bold text-[16px] ">
                    Price Renge
                  </h3>
                  <h5 className="flex pb-3.5 pt-4  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Low Budget
                  </h5>
                  <h5 className="flex  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Medium
                  </h5>
                  <h5 className="flex pt-3.5   items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    High Budget
                  </h5>
                </div>
                <div className="flex gap-4">
                  <div className="pt-10">
                    <h6 className="font-poppins_sans font-normal text-[14px]">
                      3,924
                    </h6>
                    <h6 className="pt-3.5 pb-3.5  font-poppins_sans font-normal text-[14px]">
                      3,610
                    </h6>
                    <h6 className=" pb-8 font-poppins_sans font-normal text-[14px]">
                      2,912
                    </h6>
                  </div>
                  <div className="bg-[#ff00003a] h-[100px]  relative  mt-8">
                    <icons.MdKeyboardArrowDown
                      size={20}
                      className="absolute -top-8 -right-1"
                    />
                    3
                    <data className=" bg-[#ff0000c7] h-10absolute  right-0">
                      3
                    </data>
                  </div>
                </div>
              </div>
              <div className="flex justify-between border-b pt-9 ">
                <div className="">
                  <h3 className="font-poppins_sans font-bold text-[16px] ">
                    Price/SQ Ft Filter
                  </h3>
                  <div className="bg-[#FF5A3C] w-40 h-1.5 rounded-2xl my-2 ">
                    .
                  </div>
                  <h5 className="flex pb-8  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    From $0 to $8000
                  </h5>
                </div>
              </div>
              <div className="flex justify-between border-b pt-8  ">
                <div className="">
                  <h3 className="font-poppins_sans font-bold text-[16px] ">
                    Bed/bath
                  </h3>
                  <h5 className="flex pb-3.5 pt-4  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Single
                  </h5>
                  <h5 className="flex  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Double
                  </h5>
                  <h5 className="flex pt-3.5 pb-3.5  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Up To 3
                  </h5>
                  <h5 className="flex  pb-3.5  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Up To 5
                  </h5>
                </div>
                <div className="flex gap-4">
                  <div className="pt-10">
                    <h6 className="font-poppins_sans font-normal text-[14px]">
                      3,924
                    </h6>
                    <h6 className="pt-3.5 pb-3.5  font-poppins_sans font-normal text-[14px]">
                      3,610
                    </h6>
                    <h6 className=" font-poppins_sans font-normal text-[14px]">
                      2,912
                    </h6>
                    <h6 className="pt-3.5 pb-8 font-poppins_sans font-normal text-[14px]">
                      2,687
                    </h6>
                  </div>
                  <div className="bg-[#ff00003a] h-[130px]  relative  mt-8">
                    <icons.MdKeyboardArrowDown
                      size={20}
                      className="absolute -top-8 -right-1"
                    />
                    3
                    <data className=" bg-[#ff0000c7] h-10 absolute  right-0">
                      3
                    </data>
                  </div>
                </div>
              </div>
              <div className="flex justify-between border-b pt-8 pb-8 ">
                <div className="">
                  <h3 className="font-poppins_sans font-bold text-[16px] ">
                    Catagory
                  </h3>
                  <h5 className="flex pb-3.5 pt-4  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Buying
                  </h5>
                  <h5 className="flex  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Renting
                  </h5>
                  <h5 className="flex pt-3.5 pb-3.5  items-center gap-3 font-poppins_sans font-normal text-[14px]">
                    <icons.MdCheckBoxOutlineBlank />
                    Selling
                  </h5>
                </div>
                <div className="flex gap-4">
                  <div className="pt-10">
                    <h6 className="font-poppins_sans font-normal text-[14px]">
                      3,924
                    </h6>
                    <h6 className="pt-3.5 pb-3.5  font-poppins_sans font-normal text-[14px]">
                      3,610
                    </h6>
                    <h6 className=" font-poppins_sans font-normal text-[14px]">
                      2,912
                    </h6>
                  </div>
                  <div className="bg-[#ff00003a] h-[100px]  relative  mt-8">
                    <icons.MdKeyboardArrowDown
                      size={20}
                      className="absolute -top-8 -right-1"
                    />
                    3
                    <data className=" bg-[#ff0000c7] h-10 absolute  right-0">
                      3
                    </data>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== List Content ===== */}
          <div>
            {/* Search */}
            <div className="flex items-center bg-white rounded-xl p-4 mb-6 shadow-sm">
              <input
                type="text"
                placeholder="Search For More Properties"
                className="flex-1 outline-none text-sm"
              />
              <FaSearch className="w-5 h-5 text-gray-500" />
            </div>

            {/* Property List */}
            <div className="grid gap-y-6">
              <PropertyListReusable />
              <PropertyListReusable />
              <PropertyListReusable />
              <PropertyListReusable />
              <PropertyListReusable />
              <PropertyListReusable />
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-10 gap-3 text-sm flex-wrap">
              <button className="px-3 py-1.5 border bg-slate-400 hover:bg-slate-600 text-white text-xl rounded-full">
                ←
              </button>
              <button className="px-3 py-1.5 border rounded-full hover:bg-orange-500">
                1
              </button>
              <button className="px-3 py-1.5 border rounded-full hover:bg-orange-500">
                2
              </button>
              <button className="px-3 py-1.5 border rounded-full hover:bg-orange-500">
                3
              </button>
              <button className="px-3 py-1.5 border rounded-full hover:bg-orange-500">
                4
              </button>
              <button className="px-3 py-1.5 border bg-slate-400 hover:bg-slate-600 text-white text-xl rounded-full">
                →
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PropertyListInformation;
