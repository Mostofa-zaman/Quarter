import React from "react";
import Container from "../CommonComponents/Container";
import { icons } from "../helpers/IconProvider";
import ban from "../../assets/image/banner.png";

import Slider from "react-slick";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

/* Custom Previous Arrow */
const PrevArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute left-2 md:left-[-90px] top-1/2 -translate-y-1/2 z-50 cursor-pointer"
  >
    <FaArrowLeft className="text-[40px] md:text-[45px] text-black bg-white shadow-xl rounded-full p-3" />
  </div>
);

/* Custom Next Arrow */
const NextArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute right-2 md:right-[-90px] top-1/2 -translate-y-1/2 z-50 cursor-pointer"
  >
    <FaArrowRight className="text-[40px] md:text-[45px] text-black bg-white shadow-xl rounded-full p-3" />
  </div>
);

const PropertyDetailsBannerTwo = () => {
  const settings = {
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  return (
    <section className="bg-[#D0D0D4]">
      <Container className="bg-white pt-16 md:pt-20 mb-[120px] md:mb-[200px]">
        <div className="relative">
          <Slider {...settings}>
            {/* SLIDE 1 */}
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
                {/* LEFT TEXT */}
                <div className="text-center lg:text-left">
                  <h6 className="flex justify-center lg:justify-start items-center font-Nunito_sans text-[16px] gap-3">
                    <icons.IoIosHome size={20} color="red" />
                    Real Estate Agency
                  </h6>

                  <h1 className="font-poppins_sans font-bold text-[32px] md:text-[42px] lg:text-[55px] leading-tight pt-4">
                    Find Your Dream <br /> House By Us
                  </h1>

                  <p className="font-Nunito_sans text-[16px] max-w-[350px] mx-auto lg:mx-0 py-4">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  </p>

                  <div className="flex justify-center lg:justify-start items-center gap-8 mt-4">
                    <button className="bg-[#FF5A3C] text-white py-4 px-8 rounded cursor-pointer">
                      View Properties
                    </button>

                    <div className="shadow-xl rounded-full p-6 cursor-pointer">
                      <icons.IoMdPlay color="red" size={22} />
                    </div>
                  </div>
                </div>

                {/* RIGHT IMAGE */}
                <div>
                  <img src={ban} alt="banner" className="w-full max-w-[500px] mx-auto" />
                </div>
              </div>
            </div>

            {/* SLIDE 2 */}
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
                <div className="text-center lg:text-left">
                  <h6 className="flex justify-center lg:justify-start items-center font-Nunito_sans text-[16px] gap-3">
                    <icons.IoIosHome size={20} color="red" />
                    Hot Selection
                  </h6>

                  <h1 className="font-poppins_sans font-bold text-[32px] md:text-[42px] lg:text-[55px] leading-tight pt-4">
                    Explore Premium <br /> Modern Apartments
                  </h1>

                  <p className="font-Nunito_sans text-[16px] max-w-[350px] mx-auto lg:mx-0 py-4">
                    Best rated homes with luxury living experience.
                  </p>

                  <div className="flex justify-center lg:justify-start items-center gap-8 mt-4">
                    <button className="bg-[#FF5A3C] text-white py-4 px-8 rounded cursor-pointer">
                      Discover Now
                    </button>

                    <div className="shadow-xl rounded-full p-6 cursor-pointer">
                      <icons.IoMdPlay color="red" size={22} />
                    </div>
                  </div>
                </div>

                <div>
                  <img src={ban} alt="banner" className="w-full max-w-[500px] mx-auto" />
                </div>
              </div>
            </div>
          </Slider>
        </div>
      </Container>
    </section>
  );
};

export default PropertyDetailsBannerTwo;
