import React from "react";
import Container from "../CommonComponents/Container";
import { icons } from "../helpers/IconProvider";
import card from '../../assets/image/propertycardimg.png'
import { FaSearch } from "react-icons/fa";
import PropertyCard from "../reusable/PropertyCard";

const PropertiesInformation = () => {
  return (
    <section className=" pb-40">
      <Container>
        <div className="">
          <div className="grid grid-cols-2 pb-10 justify-between">
            <div className="pt-20">
              <h2 className="text-[22px] font-poppins_sans font-bold">
                Advance Information
              </h2>
              <p className="font-Nunito_sans text-[12px] font-normal ">
                About 9,620 results (0.62 seconds){" "}
              </p>
            </div>
            <div className="pt-20 flex gap-8 justify-end items-center">
              <div className="flex items-center gap-2">
                <div className="">
                  <p>Per Page:</p>
                </div>

                <select
                  name=""
                  id=""
                  className=" px-2 py-2 outline-0 border-2 "
                >
                  <option value="num">12</option>
                  <option value="num">16</option>
                  <option value="num"> 14</option>
                  <option value="num">18</option>
                  <option value="num">20</option>
                </select>
              </div>
              <div className=" flex gap-4 items-center">
                <p>Sort By:</p>

                <select
                  name=""
                  id=""
                  className=" px-2 py-2 outline-0 border-2 "
                >
                  <option value="num">Best Match</option>
                  <option value="num">16</option>
                  <option value="num"> 14</option>
                  <option value="num">18</option>
                  <option value="num">20</option>
                </select>
              </div>
              <div className="flex items-center gap-4">
                <icons.FaSliders />
                <icons.FaSliders />
              </div>
            </div>
          </div>
          {/* ============================================================== */}

          <div className="grid grid-cols-[30%68%] justify-between gap-x-4">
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
                    <data className=" bg-[#ff0000c7] h-[40px] absolute  right-0">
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
                    <data className=" bg-[#ff0000c7] h-[40px] absolute  right-0">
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
                    <data className=" bg-[#ff0000c7] h-[40px] absolute  right-0">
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

            {/*     search bar       */}
            <div className="">
              <div className="flex items-center bg-white  rounded-xl p-4 mb-6 shadow-sm">
                <input
                  type="text"
                  placeholder="Search For More Properties"
                  className="flex-1 outline-none text-sm"
                />
                <FaSearch className="w-5 h-5 text-gray-500" />
              </div>
             <div className="grid grid-cols-2 justify-between w-full gap-11">
               <PropertyCard/>
               <PropertyCard/>
               <PropertyCard/>
               <PropertyCard/>
               <PropertyCard/>
               <PropertyCard/>
             </div>
              <div className="flex justify-center mt-10 gap-4 text-sm ">
        <button className="px-3 py-1.5 border  bg-slate-400 hover:bg-slate-600 text-white text-2xl  rounded-full">←</button>
        <button className="px-3 py-1.5  border rounded-full hover:bg-orange-500">1</button>
        <button className="px-3 py-1.5 border rounded-full hover:bg-orange-500">2</button>
        <button className="px-3 py-1.5 border rounded-full hover:bg-orange-500">3</button>
        <button className="px-3 py-1.5 border rounded-full hover:bg-orange-500">4</button>
        <button className="px-3 py-1.5 border bg-slate-400 hover:bg-slate-600 text-white text-2xl rounded-full">→</button>
      </div>
            </div>
            {/*     search bar       */}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PropertiesInformation;
