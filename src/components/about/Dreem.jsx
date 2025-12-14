import React from "react";
import Container from "../CommonComponents/Container";
import dreemimg from "../../assets/image/dreamone.png";
import dreemimgtwo from "../../assets/image/dreamtwo.png";
import dreemimgthree from "../../assets/image/dreamthree.png";
import house from "../../assets/image/banner.png";
const Dreem = () => {
  return (
    <section className="py-5 ">
      <Container>
        <div className="  grid grid-cols-[40%60%] gap-5">
       
            <div className="">
              <div className="bg-[#fff0ed] w-[130px] h-10 flex flex-col justify-center rounded-2xl">
                <p className="text-[16px] text-[#FF5A3C] font-bold font-Nunito_sans mx-auto ">
                  Core Features
                </p>
              </div>
              <h1 className="text-[42px] font-poppins_sans font-bold pt-3.5">
                Dream Living Space
              </h1>
              <h1 className="text-[42px] font-poppins_sans font-bold pb-[18px]">
                Setting New Standards
              </h1>

              <div className="flex gap-6 pb-10 bg-[#] items-center p-5 rounded mb-5 shadow  hover:bg-[#FF5A3C] hover:text-white  duration-200 ">
                <div className="shadow items-center flex bg-amber-100 p-7 rounded-full gap-4">
                  <img src={dreemimg} alt="" />
                </div>
                <div className="">
                  <h3 className=" font-poppins_sans font-bold text-[18px]">
                    The Perfect Residency
                  </h3>
                  <p className=" -font-Nunito_sans font-normal text-[16px] text-[#5C727D] pt-2.5">
                    Lorem ipsum dolor sit amet, consectetur adipisic
                  </p>
                  <p className=" font-Nunito_sans font-normal text-[16px]  text-[#5C727D]">
                    do eiusmod tempor incididunt ut labore et
                  </p>
                </div>
              </div>
              <div className="flex gap-6 pb-10 bg-[#] items-center p-5 rounded mb-5 shadow hover:bg-[#FF5A3C]  hover:text-white  duration-200 ">
                <div className=" shadow items-center flex bg-amber-100 p-7 rounded-full gap-4">
                  <img src={dreemimgtwo} alt="" />
                </div>
                <div className="">
                  <h3 className=" font-poppins_sans font-bold text-[18px]">
                    Global Architect Experts
                  </h3>
                  <p className=" -font-Nunito_sans font-normal text-[16px] text-[#5C727D] pt-2.5">
                    Lorem ipsum dolor sit amet, consectetur adipisic
                  </p>
                  <p className=" font-Nunito_sans font-normal text-[16px]  text-[#5C727D]">
                    do eiusmod tempor incididunt ut labore et
                  </p>
                </div>
              </div>
              <div className="flex gap-6 pb-10 bg-[#] items-center p-5 rounded mb-5 shadow   hover:bg-[#FF5A3C] hover:text-white duration-200  ">
                <div className=" shadow items-center flex bg-amber-100 p-7 rounded-full gap-4">
                  <img src={dreemimgthree} alt="" />
                </div>
                <div className="">
                  <h3 className=" font-poppins_sans font-bold text-[18px]">
                    Built-in Storage Cupboards
                  </h3>
                  <p className=" -font-Nunito_sans font-normal text-[16px] text-[#5C727D] pt-2.5">
                    Lorem ipsum dolor sit amet, consectetur adipisic
                  </p>
                  <p className=" font-Nunito_sans font-normal text-[16px]  text-[#5C727D]">
                    do eiusmod tempor incididunt ut labore et
                  </p>
                </div>
              </div>
           
          </div>
          <div className="pt-18">
            <picture>
              <img className="w-full" src={house} alt="" />
            </picture>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Dreem;
