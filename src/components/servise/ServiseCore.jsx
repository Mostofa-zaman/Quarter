import React from "react";
import Container from "../CommonComponents/Container";
import dreemigm from "../../assets/image/dreamone.png";
import one from "../../assets/image/serviseone.png";
import two from "../../assets/image/servisetwo.png";
import three from "../../assets/image/servisethree.png";
import four from "../../assets/image/servisefour.png";
import five from "../../assets/image/servisefive.png";
import six from "../../assets/image/servisesix.png";
import FocusReusable from "../reusable/FocusReusable";

const ServiseCore = () => {
  return (
    <section className="py-14 sm:py-18 md:py-24">
      <Container>

        {/* Section Heading */}
        <div className="text-center max-w-xl md:max-w-2xl mx-auto mb-10 md:mb-16 px-2">
          <h1 className="text-[28px] sm:text-[32px] md:text-[45px] font-poppins_sans font-bold">
            Our Core Services
          </h1>

          <div className="flex justify-center my-3 md:my-4">
            <img src={dreemigm} alt="divider" className="max-w-full" />
          </div>

          <p className="font-Nunito_sans text-gray-600 text-[14px] sm:text-[15px] md:text-[16px]">
            Lorem ipsum dolor sit amet, consectetur adipisicing
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <FocusReusable title="" img={one} />
          <FocusReusable title="" img={two} />
          <FocusReusable title="" img={three} />
          <FocusReusable title="" img={four} />
          <FocusReusable title="" img={five} />
          <FocusReusable title="" img={six} />
        </div>

      </Container>
    </section>
  );
};

export default ServiseCore;
