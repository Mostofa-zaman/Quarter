import React from "react";
import Container from "../CommonComponents/Container";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import featurimg from "../../assets/image/featureimgone.png";
import featurimgtwo from "../../assets/image/featureimgtwo.png";
import featurimgthree from "../../assets/image/featureimgthree.png";
import featurimgfour from "../../assets/image/featureimgfour.png";
import feeone from "../../assets/image/feeone.png";
import feetwo from "../../assets/image/feetwo.png";
import feethree from "../../assets/image/feethree.png";

import FeaturesReusable from "../reusable/FeaturesReusable";

const HomeFeatures = () => {
  return (
    <section className="py-10">
      <Container>
        <div className="text-center mb-10">
          <div className="bg-[#fff0ed] w-[130px] h-10 flex mx-auto justify-center rounded-2xl">
            <p className="text-[16px] text-[#FF5A3C] font-bold font-Nunito_sans">
              Properties Us
            </p>
          </div>
          <h1 className="font-poppins_sans font-bold text-3xl md:text-[48px] mt-4">
            Featured Listings
          </h1>
        </div>
      </Container>

      {/* MAIN SLIDER */}
      <div className="py-10 flex justify-center">
        <div className="w-full max-w-full px-4 md:px-0">
          <Swiper
            slidesPerView={4}
            spaceBetween={30}
            pagination={{ clickable: true }}
            modules={[Pagination]}
            breakpoints={{
              1024: {
                slidesPerView: 3,
                spaceBetween: 25,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              0: {
                slidesPerView: 1,
                spaceBetween: 10,
              },
            }}
          >
            {[ 
              { photo: feeone, img: featurimg, title: "New Apartment Nice View" },
              { photo: feetwo, img: featurimgtwo, title: "Light and modern apartment" },
              { photo: feethree, img: featurimgthree, title: "New Apartment Nice View" },
              { photo: feeone, img: featurimgfour, title: "Comfortable Apartment" },
              { photo: feethree, img: featurimgtwo, title: "New Apartment Nice View" },
              { photo: feetwo, img: featurimgthree, title: "Light and modern apartment" }
            ].map((item, i) => (
              <SwiperSlide key={i}>
                <FeaturesReusable
                  photo={item.photo}
                  img={item.img}
                  title={item.title}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default HomeFeatures;
