import React from "react";
import Container from "../CommonComponents/Container";
import lee from "../../assets/image/lee.png";
import jee from "../../assets/image/jee.png";
import eee from "../../assets/image/eee.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import ClientsReusable from "../reusable/ClientsReusable";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const PrevArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute -left-4 sm:-left-6 md:-left-12 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
  >
    <FaArrowLeft className="text-[30px] sm:text-[40px] md:text-[50px] text-black bg-white shadow-lg rounded-full p-1 sm:p-2" />
  </div>
);

const NextArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute -right-4 sm:-right-6 md:-right-12 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
  >
    <FaArrowRight className="text-[30px] sm:text-[40px] md:text-[50px] text-black bg-white shadow-lg rounded-full p-1 sm:p-2" />
  </div>
);

const Clients = () => {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const clientImages = [lee, jee, eee, lee, jee, eee];

  return (
    <section className="py-10 sm:py-14 md:py-20 bg-[#F8F8F8]">
      <Container>
        <div>
          {/* Heading */}
          <div className="text-center px-2">
            <h1 className="font-poppins_sans font-bold text-[28px] sm:text-[34px] md:text-[45px]">
              Client's Testimonial
            </h1>
            <p className="font-Nunito_sans font-normal text-[14px] sm:text-[15px] md:text-[16px] mt-2">
              Lorem ipsum dolor sit amet, consectetur adipisicing
            </p>
          </div>

          {/* Slider */}
          <div className="pt-6 sm:pt-10 md:pt-12">
            <Slider {...settings}>
              {clientImages.map((img, i) => (
                <div key={i} className="px-2 sm:px-4">
                  <ClientsReusable img={img} />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Clients;
