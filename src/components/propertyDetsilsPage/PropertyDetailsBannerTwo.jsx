import React from "react";
import Container from "../CommonComponents/Container";
import { icons } from "../helpers/IconProvider";
import ban from "../../assets/image/banner.png";

import Slider from "react-slick";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

// Custom Previous Arrow
const PrevArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute left-[-90px] top-1/2 transform -translate-y-1/2 z-50 cursor-pointer"
  >
    <FaArrowLeft className="text-[45px] text-black bg-white shadow-xl rounded-full p-3" />
  </div>
);

// Custom Next Arrow
const NextArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute right-[-90px] top-1/2 transform -translate-y-1/2 z-50 cursor-pointer"
  >
    <FaArrowRight className="text-[45px] text-black bg-white shadow-xl rounded-full p-3" />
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
    <section className=" bg-[#D0D0D4]">
      <Container className={`bg-white pt-20 mb-[200px] pb-15`} >
        <div className="">
          <div className="relative">
            <Slider {...settings}>
              {/* SLIDE 1 */}
              <div>
                <div className="grid grid-cols-2 items-center gap-10">
                  {/* LEFT TEXT */}
                  <div>
                    <h6 className="flex items-center font-Nunito_sans text-[16px] gap-3">
                      <icons.IoIosHome size={20} color="red" />
                      Real Estate Agency
                    </h6>

                    <h1 className="font-poppins_sans font-bold text-[42px] md:text-[55px] leading-[50px] md:leading-[60px] pt-4">
                      Find Your Dream <br /> House By Us
                    </h1>

                    <p className="font-Nunito_sans text-[16px] max-w-[350px] py-4">
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    </p>

                    <div className="flex items-center gap-8 mt-4">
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
                    <img src={ban} alt="banner" className="w-full" />
                  </div>
                </div>
              </div>

              {/* SLIDE 2 - duplicate with different text */}
              <div>
                <div className="grid grid-cols-2 items-center gap-10">
                  <div>
                    <h6 className="flex items-center font-Nunito_sans text-[16px] gap-3">
                      <icons.IoIosHome size={20} color="red" />
                      Hot Selection
                    </h6>

                    <h1 className="font-poppins_sans font-bold text-[42px] md:text-[55px] leading-[50px] md:leading-[60px] pt-4">
                      Explore Premium <br /> Modern Apartments
                    </h1>

                    <p className="font-Nunito_sans text-[16px] max-w-[350px] py-4">
                      Best rated homes with luxury living experience.
                    </p>

                    <div className="flex items-center gap-8 mt-4">
                      <button className="bg-[#FF5A3C] text-white py-4 px-8 rounded cursor-pointer">
                        Discover Now
                      </button>

                      <div className="shadow-xl rounded-full p-6 cursor-pointer">
                        <icons.IoMdPlay color="red" size={22} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <img src={ban} alt="banner" className="w-full" />
                  </div>
                </div>
              </div>
            </Slider>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PropertyDetailsBannerTwo;
