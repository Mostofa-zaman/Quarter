import React from "react";
import Container from "../CommonComponents/Container";
import dreemimg from "../../assets/image/dreamone.png";
import dreemimgtwo from "../../assets/image/dreamtwo.png";
import dreemimgthree from "../../assets/image/dreamthree.png";
import house from "../../assets/image/banner.png";

const Dreem = () => {
  return (
    <section className="py-5 sm:py-8 md:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-6 sm:gap-8 md:gap-10">
          {/* Left Side */}
          <div>
            <div className="bg-[#fff0ed] w-[130px] h-10 flex items-center justify-center rounded-2xl mb-3">
              <p className="text-[14px] sm:text-[15px] md:text-[16px] text-[#FF5A3C] font-bold font-Nunito_sans">
                Core Features
              </p>
            </div>
            <h1 className="text-[28px] sm:text-[36px] md:text-[42px] font-poppins_sans font-bold leading-snug">
              Dream Living Space
            </h1>
            <h1 className="text-[28px] sm:text-[36px] md:text-[42px] font-poppins_sans font-bold leading-snug pb-4">
              Setting New Standards
            </h1>

            {/* Feature Boxes */}
            {[{ img: dreemimg, title: "The Perfect Residency" },
              { img: dreemimgtwo, title: "Global Architect Experts" },
              { img: dreemimgthree, title: "Built-in Storage Cupboards" }].map((item, idx) => (
              <div
                key={idx}
                className="flex gap-4 sm:gap-6 items-start p-4 sm:p-5 mb-4 sm:mb-5 rounded-lg shadow hover:bg-[#FF5A3C] hover:text-white duration-200"
              >
                <div className="bg-amber-100 p-4 sm:p-7 rounded-full flex items-center justify-center">
                  <img src={item.img} alt={item.title} className="w-8 sm:w-10 md:w-12" />
                </div>
                <div>
                  <h3 className="font-poppins_sans font-bold text-[16px] sm:text-[18px] md:text-[18px]">
                    {item.title}
                  </h3>
                  <p className="font-Nunito_sans font-normal text-[14px] sm:text-[15px] md:text-[16px] text-[#5C727D] pt-1 sm:pt-2">
                    Lorem ipsum dolor sit amet, consectetur adipisic
                  </p>
                  <p className="font-Nunito_sans font-normal text-[14px] sm:text-[15px] md:text-[16px] text-[#5C727D]">
                    do eiusmod tempor incididunt ut labore et
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side Image */}
          <div className="pt-6 sm:pt-8 md:pt-12">
            <img src={house} alt="Dream House" className="w-full rounded-lg" />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Dreem;
