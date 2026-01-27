import React from "react";
import Container from "../CommonComponents/Container";
import dreemigm from "../../assets/image/dreamone.png";
import focusone from "../../assets/image/focusone.png";
import focustwo from "../../assets/image/focustwo.png";
import focusthree from "../../assets/image/focusthree.png";
import FocusReusable from "../reusable/FocusReusable";

const Focus = () => {
  return (
    <section className="py-10 sm:py-14 md:py-20">
      <Container>
        <div className="text-center px-2">
          {/* Heading */}
          <h1 className="text-[28px] sm:text-[34px] md:text-[45px] font-poppins_sans font-bold mb-4">
            Our Main Focus
          </h1>

          {/* Center Image */}
          <div className="flex justify-center mb-4 sm:mb-6 md:mb-8">
            <img src={dreemigm} alt="Focus" className="w-20 sm:w-28 md:w-32" />
          </div>

          {/* Subtext */}
          <p className="font-Nunito_sans font-normal text-[14px] sm:text-[15px] md:text-[16px] mb-8">
            Lorem ipsum dolor sit amet, consectetur adipisicing
          </p>

          {/* Focus Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
            <FocusReusable title="Buy a home" img={focusone} />
            <FocusReusable title="Rent a home" img={focustwo} />
            <FocusReusable title="Sell a home" img={focusthree} />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Focus;
