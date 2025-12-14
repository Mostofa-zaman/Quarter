import React from 'react'
import Container from '../CommonComponents/Container'
import { icons } from '../helpers/IconProvider'
import seelsimg from '../../assets/image/seelsimg.png'
import seelstwo from '../../assets/image/seelsimgtwo.png'

import rightone from '../../assets/image/seelsrightone.png'
import righttwo from '../../assets/image/seelsrighttwo.png'
import rightthree from '../../assets/image/seelsrightthree.png'

const items = [
    "Live Music Concerts at Luviana",
    "Our Secret Island Boat Tour is Just for You",
    "Live Music Concerts at Luviana",
    "Live Music Concerts at Luviana",
];



const Seels = () => {

    return (
        <section className='py-10'>
            <Container>
                <div className="grid grid-cols-2">
                    <div className="">

                        <div className="">
                            <div className="bg-[#fff0ed] w-[130px] h-10 flex flex-col justify-center rounded-2xl">
                                <p className='text-[16px] text-[#FF5A3C] font-bold font-Nunito_sans mx-auto '>About Us</p>
                            </div>
                            <h1 className='text-[44px] font-poppins_sans font-bold pt-4.5 pb-2.5'>Today Sells Properties</h1>
                            <p className='font-Nunito_sans text-[16px] font-normal w-[500px]'>Houzez allow you to design unlimited panels and real estate custom
                                forms to capture leads and keep record of all information</p>
                            <div className='pt-6 pb-7 '>
                                {items.map((text, i) => (
                                    <h4 key={i} className="flex py-3 items-center gap-4 font-Nunito_sans text-[16px] font-bold">
                                        <icons.TfiLayoutLineSolid size={20} color="red" />
                                        {text}
                                    </h4>
                                ))}
                            </div>
                            <div className="flex  gap-4">
                                <div className="border-r-2 border-gray-400 w-[100px]">
                                    <span className=' gap-1 flex items-center text-[16px] font-poppins_sans font-medium'>3<icons.LiaBedSolid size={20}/></span>
                                <h4 className='font-Nunito_sans text-[14px] py-2 font-bold  '>Beedrooms</h4>
                                </div>
                                <div className="border-r-2 border-gray-400 w-[100px]">
                                    <span className=' gap-1 flex items-center text-[16px] font-poppins_sans font-medium'>2<icons.PiBathtub size={20}/></span>
                                <h4 className='font-Nunito_sans text-[14px] py-2 font-bold  '>Bathrooms</h4>
                                </div>
                                <div className="border-r-2 border-gray-400 w-[100px]">
                                    <span className=' gap-1 flex items-center text-[16px] font-poppins_sans font-medium'>2<icons.FaCarAlt size={20}/></span>
                                <h4 className='font-Nunito_sans text-[14px] py-2 font-bold  '>Car parking</h4>
                                </div>
                                <div className=" w-[100px]">
                                    <span className=' gap-1 flex items-center text-[16px] font-poppins_sans font-medium'>3450<icons.BsBoxArrowUpRight size={20}/></span>
                                <h4 className='font-Nunito_sans text-[14px] py-2 font-bold  '>Squre Ft</h4>
                                </div>
                               
                            </div>
                            <div className="flex pt-6 gap-10">
                              <div className="p-2 shadow">
                                  <picture>
                                    <img className='w-full h-full' src={seelsimg} alt="" />
                                </picture>
                              </div>
                              <div className="p-2 shadow">
                                  <picture>
                                    <img className='w-full h-full' src={seelstwo} alt="" />
                                </picture>
                              </div>
                              <div className="p-2 shadow">
                                  <picture>
                                    <img className='w-full h-full' src={seelsimg} alt="" />
                                </picture>
                              </div>
                                
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-[50%50%] gap-4">
                        <div className="">
                            <picture>
                                <img className='w-full'  src={rightone} alt="" />
                            </picture>
                        </div>
                        <div className=" ">
                           <div className=" mb-4">
                             <picture >
                                <img  className='w-full h-[332px]' src={righttwo} alt="" />
                            </picture>
                           </div>
                           <div className="">
                             <picture>
                                <img className='w-full h-[332px]' src={rightthree} alt="" />
                            </picture>
                           </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default Seels