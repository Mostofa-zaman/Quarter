import React from "react";
import Container from "../CommonComponents/Container";
import dreemigm from '../../assets/image/dreamone.png'
import one from '../../assets/image/serviseone.png'
import two from '../../assets/image/servisetwo.png'
import three from '../../assets/image/servisethree.png'
import four from '../../assets/image/servisefour.png'
import five from '../../assets/image/servisefive.png'
import six from '../../assets/image/servisesix.png'
import FocusReusable from "../reusable/FocusReusable";

const ServiseCore = () => {
  return (
    <section className="pb-30 ">
      <Container>
        <div className="">
          <div className=" justify-center items-center text-center">
            <h1 className="absolute pl-[490px]  text-[45px] font-poppins_sans font-bold ">
           Our Core Services
            </h1>
            {/* <icons.FaHome size={40}  className=' ml-162'/> */}
            <div className="items-center justify-center pl-[630px] ">
              <img src={dreemigm} alt="" />
            </div>
            <p className="pt-8 font-Nunito_sans font-normal text-[16px]">
              Lorem ipsum dolor sit amet, consectetur adipisicing
            </p>
          </div>
          <div className="grid grid-cols-3">
            <FocusReusable title='' img={one} />
            <FocusReusable title='' img={two}/>
            <FocusReusable title='' img={three}/>
            <FocusReusable title='' img={four}/>
            <FocusReusable title='' img={five}/>
            <FocusReusable title='' img={six}/>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ServiseCore;
