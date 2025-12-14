import React from 'react'
import Container from '../CommonComponents/Container'
import sketch from '../../assets/image/sketch.png'
const items = ["The Studio", "Deluxe Portion", "Penthouse", "Top Garden", "Double Height"];

const HomePlan = () => {
    return (
        <section>
            <Container>
                <div className=" ">
                    <div className=" text-center">
                        <div className="bg-[#fff0ed] w-40 h-10 flex flex-col mx-auto justify-center rounded-2xl">
                            <p className='text-[16px] text-center justify-center items-center text-[#FF5A3C] font-bold font-Nunito_sans mx-auto '>Apartment Sketch</p>
                        </div>
                        <h1 className='text-[48px] font-poppins_sans font-bold pt-3'>Apartments Plan</h1>
                        <div className="">
                            <div className="space-y-2 flex gap-14 mx-auto justify-center items-center ">
                                {items.map((item, i) => (
                                    <h4 key={i} className=" hover:text-[#FF5A3C] border-b-1  py-1 font-poppins_sans font-bold text-[16px] ">
                                        {item}
                                    </h4>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 pt-10 pb-10">
                        <div className="text-white w-[596px]  bg-[#FF5A3C] pt-11 pr-[74px] pb-10 pl-15 rounded ">
                            <h3 className='font-poppins_sans font-bold text-[30px] '>Deluxe Portion</h3>
                            <p className='font-Nunito_sans font-medium text-[16px] pb-7 max-w-[451px] pt-2'>Enimad minim veniam quis nostrud exercitation ullamco laboris.
                                Lorem ipsum dolor sit amet cons aetetur adipisicing elit sedo
                                eiusmod tempor.Incididunt labore et dolore magna aliqua.
                                sed ayd minim veniam.</p>
                            <h4 className='font-poppins_sans font-normal text-[16px]'>Total Area ...................................................................   <span className='font-poppins_sans font-medium text-[15px] '>2800 Sq. Ft</span></h4>
                            <h4 className='font-poppins_sans font-normal text-[16px] pt-[29px] pb-[29px]'>Bedroom. ..................................................................... <span className='font-poppins_sans font-medium text-[15px]'>150 Sq. Ft</span></h4>
                            <h4 className='font-poppins_sans font-normal text-[16px]'>Bathroom. ...................................................................... <span className='font-poppins_sans font-medium text-[15px]'>45 Sq. Ft</span></h4>
                            <h4 className='font-poppins_sans font-normal text-[16px] pt-[29px] pb-[29px]'>Smoking/Pets  .................................................................. <span className='font-poppins_sans font-medium text-[15px]'>Allowed</span></h4>
                            <h4 className='font-poppins_sans font-normal text-[16px] pb-[29px]'>Parking Available  ......................................................... <span className='font-poppins_sans font-medium text-[15px]'>650 Sq. Ft</span></h4>
                            <h4 className='font-poppins_sans font-normal text-[16px]'>Lounge ............................................................................. <span className='font-poppins_sans font-medium text-[15px]'>$4,500</span></h4>
                        </div>
                        <div className="">
                            <picture>
                                <img className='w-fit' src={sketch} alt="" />
                            </picture>
                        </div>
                    </div>

                </div>
            </Container>
        </section>
    )
}

export default HomePlan