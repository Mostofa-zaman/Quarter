import React from "react";
import Container from "../CommonComponents/Container";
import { icons } from "../helpers/IconProvider";
import discimg from "../../assets/image/jee.png";

import { FaBed, FaWarehouse, FaShower, FaParking } from "react-icons/fa";
// import { GiGymBag, GiGarden } from "react-icons/gi";
import { MdOutlineRestaurant } from "react-icons/md";
import { PiArmchair } from "react-icons/pi";
import { FaTreeCity } from "react-icons/fa6";
import { CgGym } from "react-icons/cg";

const features = [
  {
    icon: <PiArmchair size={22} />,
    title: "Living Room",
    size: "20 x 16 sq feet",
  },
  { icon: <FaWarehouse size={22} />, title: "Garage", size: "20 x 16 sq feet" },
  {
    icon: <MdOutlineRestaurant size={22} />,
    title: "Dining Area",
    size: "20 x 16 sq feet",
  },
  { icon: <FaBed size={22} />, title: "Bedroom", size: "20 x 16 sq feet" },
  { icon: <FaShower size={22} />, title: "Bathroom", size: "20 x 16 sq feet" },
  { icon: <CgGym size={22} />, title: "Gym Area", size: "20 x 16 sq feet" },
  { icon: <FaTreeCity size={22} />, title: "Garden", size: "20 x 16 sq feet" },
  { icon: <FaParking size={22} />, title: "Parking", size: "20 x 16 sq feet" },
];
const PropertyDiscription = () => {
  return (
    <section className="">
      <Container>
        <div className="grid grid-cols-[70%30%] gap-4 justify-between ">
          <div className="">
            <div className="flex justify-between  flex-nowrap w-full overflow-hidden">
              {/* LEFT SIDE */}
              <div className="flex gap-8  flex-nowrap">
                <div className="bg-[#F58727] w-[130px] h-10 flex items-center justify-center rounded">
                  <p className="text-[16px] text-white font-bold font-Nunito_sans">
                    FEATURED
                  </p>
                </div>

                <div className="bg-[#B13BFF] w-[130px] h-10 flex items-center justify-center rounded">
                  <p className="text-[16px] text-white font-bold font-Nunito_sans">
                    FOR RENT
                  </p>
                </div>

                <div className="flex gap-2 text-center  whitespace-nowrap">
                  <p className="text-[16px] items-center font-bold font-Nunito_sans h-4 border-r pr-2 whitespace-nowrap">
                    July 27, 2021
                  </p>
                  <p className="text-[16px] items-center font-bold font-Nunito_sans whitespace-nowrap">
                    4 Comments
                  </p>
                </div>
              </div>

              {/* RIGHT ICONS */}
              <div className="flex gap-4  whitespace-nowrap">
                <icons.BsArrowsAngleContract
                  className="shadow text-red-400 p-2"
                  size={40}
                />
                <icons.FaRegHeart
                  className="shadow text-red-400 p-2"
                  size={40}
                />
                <icons.FaPlus className="shadow text-red-400 p-2" size={40} />
              </div>
            </div>
            <div className="flex justify-between pt-10">
              <h1 className="font-poppins_sans font-bold text-[36px]">
                Diamond Manor Apartment
              </h1>
              <p className="font-poppins_sans font-bold text-[25px] pb-6 text-orange-600">
                $ 349,00/Month
              </p>
            </div>
            <p className="flex items-center gap-2">
              <icons.FaLocationDot />
              Belmont Gardens, Chicago
            </p>

            <h3 className="border-l border-orange-300 pl-2  mt-8 mb-6 font-poppins_sans font-bold text-[22px]">
              Description
            </h3>
            <p>
              Massa tempor nec feugiat nisl pretium. Egestas fringilla phasellus
              faucibus scelerisque eleifend donec Porta nibh venenatis cras sed
              felis eget velit aliquet. Neque volutpat ac tincidunt vitae semper
              quis lectus. Turpis in eu mi bibendum neque egestas congue
              quisque. Sed elementum tempus egestas sed sed risus pretium quam.
              Dignissim sodales ut eu sem. Nibh mauris cursus mattis molestee
              iaculis at erat pellentesque. Id interdum velit laoreet id donec
              ultrices tincidunt.
            </p>
            <p className="pt-6 max-w-[750px]">
              To the left is the modern kitchen with central island, leading
              through to the unique breakfast family room which feature glass
              walls and doors out onto the garden and access to the separate
              utility room.
            </p>

            <h3 className="border-l border-orange-300 pl-2 mt-4 font-poppins_sans font-bold text-[22px]">
              Property Details
            </h3>

            <div className="flex bg-gray-200 gap-15 p-8 mt-6">
              <div className="border-r-2 border-gray-400 pr-40">
                <h5 className="font-poppins_sans font-normal text-[14px]">
                  Property ID:
                  <span className="font-poppins_sans font-bold text-[14px]">
                    HZ29
                  </span>
                </h5>
                <h5 className="pt-6 pb-6 font-poppins_sans font-normal text-[14px]">
                  Home Area:{" "}
                  <span className="font-poppins_sans font-bold text-[14px]">
                    120 sqft
                  </span>
                </h5>
                <h5 className="font-poppins_sans font-normal text-[14px]">
                  Rooms:{" "}
                  <span className="font-poppins_sans font-bold text-[14px]">
                    7
                  </span>
                </h5>
                <h5 className="pt-6 pb-6 font-poppins_sans font-normal text-[14px]">
                  Baths:{" "}
                  <span className="font-poppins_sans font-bold text-[14px]">
                    2
                  </span>
                </h5>
                <h5 className="font-poppins_sans font-normal text-[14px]">
                  Year built:{" "}
                  <span className="font-poppins_sans font-bold text-[14px]">
                    1992
                  </span>
                </h5>
              </div>
              <div className="">
                <h5 className="font-poppins_sans font-normal text-[14px]">
                  Year built:{" "}
                  <span className="font-poppins_sans font-bold text-[14px]">
                    1992
                  </span>
                </h5>
                <h5 className="pt-6 pb-6 font-poppins_sans font-normal text-[14px]">
                  Lot Area:{" "}
                  <span className="font-poppins_sans font-bold text-[14px]">
                    HZ29
                  </span>
                </h5>
                <h5 className="font-poppins_sans font-normal text-[14px]">
                  Lot dimensions:{" "}
                  <span className="font-poppins_sans font-bold text-[14px]">
                    120 sqft
                  </span>
                </h5>
                <h5 className="pt-6 pb-6 font-poppins_sans font-normal text-[14px]">
                  Price:{" "}
                  <span className="font-poppins_sans font-bold text-[14px]">
                    2
                  </span>
                </h5>
                <h5 className="font-poppins_sans font-normal text-[14px]">
                  Property Status:{" "}
                  <span className="font-poppins_sans font-bold text-[14px]">
                    For Sale
                  </span>
                </h5>
              </div>
            </div>
            <h3 className="border-l border-orange-300 pl-2 mt-10 font-poppins_sans font-bold text-[22px]">
              Facts and Features
            </h3>

            <div className="grid grid-cols-4 gap-y-6 gap-x-10 pt-6">
              {features.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  {/* ICON BOX */}
                  <div className="w-12 h-12 flex items-center justify-center rounded bg-orange-50 text-orange-400">
                    {item.icon}
                  </div>

                  {/* TEXT */}
                  <div>
                    <h3 className="font-bold text-[16px] text-[#0A2942]">
                      {item.title}
                    </h3>
                    <p className="text-[12px] text-gray-500">{item.size}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="">
            <div className="shadow text-center justify-center items-center p-10">
              <picture>
                <img
                  className="justify-center items-center mx-auto "
                  src={discimg}
                  alt=""
                />
              </picture>
              <h3 className="font-poppins_sans font-bold text-[22px] ">
                Jehnny Rose
              </h3>
              <p className="text-[12px] font-normal font-Nunito_sans">
                Traveller/Photographer
              </p>
              <div className="flex items-center gap-2 justify-center">
                <div className="flex gap-1">
                  <icons.IoIosStarOutline size={10} color="red" />
                  <icons.IoIosStarOutline size={10} color="red" />
                  <icons.IoIosStarOutline size={10} color="red" />
                  <icons.IoIosStarOutline size={10} color="red" />
                  <icons.IoIosStarOutline size={10} color="red" />
                </div>
                <span className="text-[8px] font-normal font-Nunito_sans pt-2 pb-4">
                  (1 Review)
                </span>
              </div>
              <p className="text-[16px]  font-normal font-Nunito_sans">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore
              </p>
              <div className=" justify-center flex gap-4 pt-8">
                <icons.FaFacebookF />
                <icons.CiTwitter />
                <icons.FaInstagram />
                <icons.FaGooglePlusG />
              </div>
            </div>
            <div className="relative bg-white rounded-xl p-6 mb-6 shadow mt-5">
              <h3 className="border-l border-orange-300 pl-2 mt-4 mb-4 font-poppins_sans font-bold text-[22px]">
                Search Bar
              </h3>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Search blogs"
                  className="w-full p-3.5 pr-20 border border-gray-300 rounded outline-none"
                />

                <div className="absolute right-0 top-0 h-full w-22 bg-[#FF5A3C] flex items-center justify-center text-gray-700 rounded-r">
                  <icons.CiSearch size={28} />
                </div>
              </div>
            </div>
{/* ======================================= */}
            <div className="">
              <div className="max-w-sm mx-auto bg-[#f5f6fa] p-6 rounded-xl shadow">
                <h2 className="text-xl font-semibold text-gray-800 mb-6">
                  Drop Messege For Book
                </h2>

                {/* Name */}
                <div className="relative mb-6">
                  <icons.FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="text"
                    placeholder="Your Name*"
                    className="w-full pl-10 pr-4 py-3  outline-none bg-white"
                  />
                </div>

                {/* Email */}
                <div className="relative mb-6">
                  <icons.FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="email"
                    placeholder="Your Email*"
                    className="w-full pl-10 pr-4 py-3 bg-white outline-none"
                  />
                </div>

                {/* Message */}
                <div className="relative mb-6">
                  <icons.FaRegCommentDots className="absolute left-3 top-4 text-gray-400 text-sm" />
                  <textarea
                    rows="4"
                    placeholder="Write Messege"
                    className="w-full pl-10 pr-4 py-3 bg-white outline-none  resize-none"
                  ></textarea>
                </div>

                {/* Button */}
                <button className="w-full bg-[#ff6b4a] text-white py-3 rounded-md font-medium hover:bg-[#ff5a36] transition">
                  Send Messege
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PropertyDiscription;
