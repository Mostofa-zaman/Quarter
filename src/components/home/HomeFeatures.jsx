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
        <div className="text-center">
          <div className="bg-[#fff0ed] w-[130px] h-10 flex mx-auto justify-center rounded-2xl">
            <p className="text-[16px] text-[#FF5A3C] font-bold font-Nunito_sans">
              Properties Us
            </p>
          </div>
          <h1 className="font-poppins_sans font-bold text-[48px]">
            Featured Listings
          </h1>
        </div>
      </Container>

      {/* MAIN SLIDER */}
      <div className="py-10 flex justify-center">
        <div className="w-[1500px]">
          <Swiper
            slidesPerView={4}
            spaceBetween={30}
            pagination={{ clickable: true }}
            modules={[Pagination]}
          >
            <SwiperSlide>
              <FeaturesReusable
                photo={feeone}
                img={featurimg}
                title="New Apartment Nice View"
              />
            </SwiperSlide>

            <SwiperSlide>
              <FeaturesReusable
                photo={feetwo}
                img={featurimgtwo}
                title="Light and modern apartment"
              />
            </SwiperSlide>

            <SwiperSlide>
              <FeaturesReusable
                photo={feethree}
                img={featurimgthree}
                title="New Apartment Nice View"
              />
            </SwiperSlide>

            <SwiperSlide>
              <FeaturesReusable
                photo={feeone}
                img={featurimgfour}
                title="Comfortable Apartment"
              />
            </SwiperSlide>

            <SwiperSlide>
              <FeaturesReusable
                photo={feethree}
                img={featurimgtwo}
                title="New Apartment Nice View"
              />
            </SwiperSlide>

            <SwiperSlide>
              <FeaturesReusable
                photo={feetwo}
                img={featurimgthree}
                title="Light and modern apartment"
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default HomeFeatures;
