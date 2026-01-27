import React from 'react'
import Container from '../CommonComponents/Container'
import leadingone from '../../assets/image/leading.png'
import leadingtwo from '../../assets/image/leadingimgtwo.png'
import shape from '../../assets/image/shape.png'
import { icons } from '../helpers/IconProvider'

const Leading = () => {
  return (
    <section className="py-10">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[45%55%] gap-10">

          {/* IMAGE PART */}
          <div className="flex justify-center p-5">
            <div className="bg-[#7770703c] rounded relative p-3">

              <div className="relative z-50">
                <img src={leadingone} alt="" className="max-w-full h-auto" />
              </div>

              <div className="absolute -left-10 -top-5 z-40 hidden sm:block">
                <img src={shape} alt="" />
              </div>

              <div className="absolute -left-10 bottom-3 z-50 hidden sm:block">
                <img src={leadingtwo} alt="" />
              </div>

              <div className="absolute bottom-20 left-28 z-50 hidden sm:block">
                <icons.FaRegCirclePlay size={60} color="red" />
              </div>

              <div className="bg-[#00000077] absolute top-10 left-5 rounded z-[60]">
                <span className="font-poppins_sans font-bold text-[40px] sm:text-[60px] text-white px-6 sm:px-8 pt-2 cursor-pointer">
                  25+
                </span>
                <p className="font-poppins_sans font-medium text-[16px] sm:text-[23px] text-white pl-6 sm:pl-35 cursor-pointer pb-5">
                  years Of Experience
                </p>
              </div>

            </div>
          </div>

          {/* CONTENT PART */}
          <div className="pt-5 lg:pt-10">

            <div className="bg-[#fff0ed] w-[130px] h-10 flex justify-center items-center rounded-2xl">
              <p className="text-[16px] text-[#FF5A3C] font-bold font-Nunito_sans">
                About Us
              </p>
            </div>

            <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-poppins_sans font-bold pt-3.5">
              The Leading Real Estate
            </h1>
            <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-poppins_sans font-bold pb-[18px]">
              Rental Marketplace
            </h1>

            <p className="font-Nunito_sans text-[14px] sm:text-[16px] font-normal">
              Over 39,000 people work for us in more than 70 countries all over the
            </p>
            <p className="font-Nunito_sans text-[14px] sm:text-[16px] font-normal">
              This breadth of global coverage, combined with specialist services
            </p>

            {/* FEATURES */}
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 pt-4">
              <div className="flex items-center gap-4">
                <div className="hover:bg-[#FF5A3C] bg-[#00000038] p-2 rounded-full duration-200">
                  <icons.FaHome />
                </div>
                <h3 className="font-Nunito_sans font-bold text-[16px]">
                  Smart Home Design
                </h3>
              </div>

              <div className="flex items-center gap-4">
                <div className="hover:bg-[#FF5A3C] bg-[#00000038] p-2 rounded-full duration-200">
                  <icons.GiVolcano />
                </div>
                <h3 className="font-Nunito_sans font-bold text-[16px]">
                  Beautiful Scene Around
                </h3>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
              <div className="flex items-center gap-4 pt-6">
                <div className="hover:bg-[#FF5A3C] bg-[#00000038] p-2 rounded-full duration-200">
                  <icons.FaHeartCirclePlus />
                </div>
                <h3 className="font-Nunito_sans font-bold text-[16px]">
                  Exceptional Lifestyle
                </h3>
              </div>

              <div className="flex items-center gap-4 pt-6">
                <div className="hover:bg-[#FF5A3C] bg-[#00000038] p-2 rounded-full duration-200">
                  <icons.MdPayment />
                </div>
                <h3 className="font-Nunito_sans font-bold text-[16px]">
                  Complete 24/7 Security
                </h3>
              </div>
            </div>

            <div className="max-w-[500px] py-6 sm:py-8 border-l-4 bg-[#00000008] border-[#ff5a3c] pl-5 mt-8">
              <h3 className="font-Nunito_sans text-[16px] sm:text-[18px] text-[#5C727D]">
                "Enimad minim veniam quis nostrud exercitation
              </h3>
              <h3 className="font-Nunito_sans text-[16px] sm:text-[18px] text-[#5C727D]">
                ullamco laboris. Lorem ipsum dolor sit amet"
              </h3>
            </div>

            <div className="pt-[33px]">
              <button className="bg-[#ff5a3c] hover:bg-black duration-200 text-white font-Nunito_sans font-bold py-4 sm:py-5 px-10 sm:px-15 rounded">
                Make An Enquiry
              </button>
            </div>

          </div>
        </div>
      </Container>
    </section>
  )
}

export default Leading
