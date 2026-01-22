import React from "react";
import Container from "../CommonComponents/Container";
import { icons } from "../helpers/IconProvider";

const Header = () => {
  return (
    <section className="bg-[#0A2C3D] z-[100] fixed w-full">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 lg:gap-0">

          {/* LEFT INFO */}
          <div className="hidden md:flex gap-4">
            <p className="flex text-white items-center text-[14px] lg:text-[16px] gap-3 pr-3 border-[#c4bcbc] border-r font-NORMAL font-Nunito_sans">
              <icons.FaLocationDot size={18} />
              254 Lillian Blvd, Holbrook
            </p>

            <p className="flex text-white items-center text-[14px] lg:text-[16px] font-NORMAL font-Nunito_sans gap-3">
              <icons.SlEnvolopeLetter size={15} />
              info@santizex-site.com
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4 flex-wrap justify-center lg:justify-end w-full lg:w-auto">

            {/* SOCIAL ICONS */}
            <div className="flex gap-4">
              <icons.FaFacebookF size={18} color="white" />
              <icons.CiTwitter size={18} color="white" />
              <icons.FaVimeoV size={18} color="white" />
            </div>

            {/* BUTTON */}
            <div className="bg-[#FF5A3C] px-6 py-3 md:px-10 md:py-4 lg:px-20 lg:py-8">
              <button className="text-white font-poppins_sans font-normal text-[14px] md:text-[16px] lg:text-[18px]">
                Add Listings
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Header;
