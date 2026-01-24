import React from "react";
import Container from "../CommonComponents/Container";
import { icons } from "../helpers/IconProvider";
import discimg from "../../assets/image/jee.png";

import { FaBed, FaWarehouse, FaShower, FaParking } from "react-icons/fa";
import { MdOutlineRestaurant } from "react-icons/md";
import { PiArmchair } from "react-icons/pi";
import { FaTreeCity } from "react-icons/fa6";
import { CgGym } from "react-icons/cg";

const features = [
  { icon: <PiArmchair size={22} />, title: "Living Room", size: "20 x 16 sq feet" },
  { icon: <FaWarehouse size={22} />, title: "Garage", size: "20 x 16 sq feet" },
  { icon: <MdOutlineRestaurant size={22} />, title: "Dining Area", size: "20 x 16 sq feet" },
  { icon: <FaBed size={22} />, title: "Bedroom", size: "20 x 16 sq feet" },
  { icon: <FaShower size={22} />, title: "Bathroom", size: "20 x 16 sq feet" },
  { icon: <CgGym size={22} />, title: "Gym Area", size: "20 x 16 sq feet" },
  { icon: <FaTreeCity size={22} />, title: "Garden", size: "20 x 16 sq feet" },
  { icon: <FaParking size={22} />, title: "Parking", size: "20 x 16 sq feet" },
];

const PropertyDiscription = () => {
  return (
    <section className="pb-24 md:pb-40">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[70%_30%] gap-10">
          {/* LEFT CONTENT */}
          <div className="space-y-8">
            {/* FEATURE & INFO */}
            <div className="flex flex-col md:flex-row justify-between gap-4 flex-wrap">
              <div className="flex gap-4 flex-wrap">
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
                <div className="flex gap-2 text-center whitespace-nowrap">
                  <p className="text-[16px] font-bold font-Nunito_sans border-r pr-2">
                    July 27, 2021
                  </p>
                  <p className="text-[16px] font-bold font-Nunito_sans">
                    4 Comments
                  </p>
                </div>
              </div>

              <div className="flex gap-4 flex-wrap">
                <icons.BsArrowsAngleContract className="shadow text-red-400 p-2" size={40} />
                <icons.FaRegHeart className="shadow text-red-400 p-2" size={40} />
                <icons.FaPlus className="shadow text-red-400 p-2" size={40} />
              </div>
            </div>

            {/* TITLE & PRICE */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-6">
              <h1 className="font-poppins_sans font-bold text-[36px]">
                Diamond Manor Apartment
              </h1>
              <p className="font-poppins_sans font-bold text-[25px] text-orange-600">
                $ 349,00/Month
              </p>
            </div>

            <p className="flex items-center gap-2">
              <icons.FaLocationDot />
              Belmont Gardens, Chicago
            </p>

            {/* DESCRIPTION */}
            <h3 className="border-l border-orange-300 pl-2 mt-8 mb-6 font-poppins_sans font-bold text-[22px]">
              Description
            </h3>
            <p>
              Massa tempor nec feugiat nisl pretium. Egestas fringilla phasellus
              faucibus scelerisque eleifend donec Porta nibh venenatis cras sed
              felis eget velit aliquet...
            </p>
            <p className="pt-6 max-w-full md:max-w-[750px]">
              To the left is the modern kitchen with central island...
            </p>

            {/* PROPERTY DETAILS */}
            <h3 className="border-l border-orange-300 pl-2 mt-4 font-poppins_sans font-bold text-[22px]">
              Property Details
            </h3>
            <div className="flex flex-col md:flex-row bg-gray-200 gap-6 p-6 md:p-8 mt-6">
              <div className="flex flex-col gap-4 border-b md:border-b-0 md:border-r border-gray-400 pb-4 md:pb-0 md:pr-6">
                <h5 className="text-[14px] font-normal">
                  Property ID: <span className="font-bold">HZ29</span>
                </h5>
                <h5 className="text-[14px] font-normal">
                  Home Area: <span className="font-bold">120 sqft</span>
                </h5>
                <h5 className="text-[14px] font-normal">
                  Rooms: <span className="font-bold">7</span>
                </h5>
                <h5 className="text-[14px] font-normal">
                  Baths: <span className="font-bold">2</span>
                </h5>
                <h5 className="text-[14px] font-normal">
                  Year built: <span className="font-bold">1992</span>
                </h5>
              </div>
              <div className="flex flex-col gap-4">
                <h5 className="text-[14px] font-normal">
                  Lot Area: <span className="font-bold">HZ29</span>
                </h5>
                <h5 className="text-[14px] font-normal">
                  Lot dimensions: <span className="font-bold">120 sqft</span>
                </h5>
                <h5 className="text-[14px] font-normal">
                  Price: <span className="font-bold">2</span>
                </h5>
                <h5 className="text-[14px] font-normal">
                  Property Status: <span className="font-bold">For Sale</span>
                </h5>
              </div>
            </div>

            {/* FACTS & FEATURES */}
            <h3 className="border-l border-orange-300 pl-2 mt-10 font-poppins_sans font-bold text-[22px]">
              Facts and Features
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 pt-6">
              {features.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-12 h-12 flex items-center justify-center rounded bg-orange-50 text-orange-400">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-[16px] text-[#0A2942]">{item.title}</h3>
                    <p className="text-[12px] text-gray-500">{item.size}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-6">
            {/* IMAGE & INFO */}
            <div className="shadow text-center p-6 rounded-xl">
              <img className="mx-auto" src={discimg} alt="" />
              <h3 className="font-poppins_sans font-bold text-[22px] mt-4">Jehnny Rose</h3>
              <p className="text-[12px] font-normal font-Nunito_sans">Traveller/Photographer</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <icons.IoIosStarOutline key={i} size={10} color="red" />
                  ))}
                </div>
                <span className="text-[8px] pt-2">(1 Review)</span>
              </div>
              <p className="text-[16px] font-normal font-Nunito_sans mt-2">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit...
              </p>
              <div className="flex justify-center gap-4 pt-4">
                <icons.FaFacebookF />
                <icons.CiTwitter />
                <icons.FaInstagram />
                <icons.FaGooglePlusG />
              </div>
            </div>

            {/* SEARCH BAR */}
            <div className="relative bg-white rounded-xl p-4 shadow">
              <h3 className="border-l border-orange-300 pl-2 mb-2 font-poppins_sans font-bold text-[22px]">
                Search Bar
              </h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search blogs"
                  className="w-full p-3 pr-16 border border-gray-300 rounded outline-none"
                />
                <div className="absolute right-0 top-0 h-full w-12 bg-[#FF5A3C] flex items-center justify-center rounded-r">
                  <icons.CiSearch size={20} />
                </div>
              </div>
            </div>

            {/* CONTACT FORM */}
            <div className="bg-[#f5f6fa] p-6 rounded-xl shadow">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Drop Message For Book</h2>
              <div className="space-y-4">
                <div className="relative">
                  <icons.FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input type="text" placeholder="Your Name*" className="w-full pl-10 py-2 rounded outline-none" />
                </div>
                <div className="relative">
                  <icons.FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input type="email" placeholder="Your Email*" className="w-full pl-10 py-2 rounded outline-none" />
                </div>
                <div className="relative">
                  <icons.FaRegCommentDots className="absolute left-3 top-2 text-gray-400 text-sm" />
                  <textarea placeholder="Write Message" rows="4" className="w-full pl-10 py-2 rounded outline-none resize-none" />
                </div>
                <button className="w-full bg-[#ff6b4a] text-white py-2 rounded-md hover:bg-[#ff5a36] transition">Send Message</button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PropertyDiscription;
