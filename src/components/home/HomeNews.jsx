import React from 'react'
import Container from '../CommonComponents/Container'
import newsone from '../../assets/image/newsone.png'
import newstwo from '../../assets/image/newstwo.png'
import newsthree from '../../assets/image/newsthree.png'
import newsfour from '../../assets/image/newsfour.png'

import { icons } from '../helpers/IconProvider'
const HomeNews = () => {
    return (
        <section className='py-10'>
            <Container>
                <div className="">
                    <div className="">
                        <div className="bg-[#fff0ed] w-40 h-10 flex flex-col mx-auto justify-center rounded-2xl">
                            <p className='text-[16px] text-center justify-center items-center text-[#FF5A3C] font-bold font-Nunito_sans mx-auto '>News & Blogs</p>
                        </div>
                        <h1 className='text-[48px] w-[550px] mx-auto text-center font-poppins_sans font-bold pt-3'>See Our Leatest News
                            & Read Blogs</h1>
                    </div>
                    <div className="grid grid-cols-[30%70%] justify-between py-8 gap-10">
                        <div className="">

                            <div className=" gap-4">
                                <div className="mb-10 rounded bg-[#000000b7] h-[260px] w-full relative">
                                    <picture>
                                        <img className='w-full' src={newsone} alt="" />
                                    </picture>
                                    <div className="top-25 pl-6 flex absolute gap-2 items-center">
                                        <p className='font-poppins_sans font-medium text-[15px] text-white '>Product Design</p>
                                        <div className="py-1 rounded-2xl px-6 shadow bg-white">
                                            <span className='font-Nunito_sans font-bold text-[12px] '>02 sep 2020</span>
                                        </div>
                                    </div>
                                    <h4 className=' pl-6 font-poppins_sans font-bold text-[20px] text-white absolute bottom-8 cursor-pointer  w-[250px]'>This consumer-focused
                                        blog gives clients</h4>

                                </div>
                                <div className=" rounded bg-[#0000009c] h-[260px] w-full relative">
                                    <picture>
                                        <img className='w-full' src={newstwo} alt="" />
                                    </picture>
                                    <div className="top-25 pl-6 flex absolute gap-2 items-center">
                                        <p className='font-poppins_sans font-medium text-[15px] text-white '>Product Design</p>
                                        <div className="py-1 rounded-2xl px-6 shadow bg-white">
                                            <span className='font-Nunito_sans font-bold text-[12px] '>02 sep 2020</span>
                                        </div>
                                    </div>
                                    <h4 className=' pl-6 font-poppins_sans font-bold text-[20px] text-white absolute bottom-8 cursor-pointer  w-[250px]'>This consumer-focused
                                        blog gives clients</h4>

                                </div>
                            </div>

                        </div>
                        <div className=" grid grid-cols-2 justify-between pb-20">

                            <div className="rounded bg-[#0000009c] h-[560px] w-[390px] relative">
                                <picture>
                                    <img className='w-full h-[560px]' src={newsthree} alt="" />
                                </picture>
                                <div className="bottom-40 pl-8 flex absolute gap-2 items-center">
                                    <p className='font-poppins_sans font-medium text-[15px] text-white '>Web Developer</p>
                                    <div className="py-1 rounded-2xl px-8 shadow bg-white">
                                        <span className='font-Nunito_sans font-bold text-[12px] '>02 sep 2020</span>
                                    </div>
                                </div>
                                <h4 className=' pl-8 font-poppins_sans font-bold text-[20px] text-white absolute bottom-20 cursor-pointer  w-[300px]'>Have an ear to the ground
                                    on what real estate invest</h4>
                                <button className='flex gap-4 items-center absolute bottom-12 pl-8 text-white'>Read More <icons.FaGreaterThan className='shadow bg-white rounded-full' size={12} color='black'/></button>


                            </div>
                            <div className="rounded bg-[#0000009c] h-[560px] w-[390px] relative">
                                <picture>
                                    <img className='w-full h-[560px]' src={newsfour} alt="" />
                                </picture>
                                <div className="bottom-40 pl-8 flex absolute gap-2 items-center">
                                    <p className='font-poppins_sans font-medium text-[15px] text-white '>Estate Agencie</p>
                                    <div className="py-1 rounded-2xl px-6 shadow bg-white">
                                        <span className='font-Nunito_sans font-bold text-[12px] '>02 sep 2020</span>
                                    </div>
                                </div>
                                <h4 className=' pl-8 font-poppins_sans font-bold text-[20px] text-white absolute bottom-20 cursor-pointer  w-[300px]'>appraisal skills and real
estate career? McKissock</h4>
                                <button className='flex gap-4 items-center absolute bottom-12 pl-8 text-white'>Read More <icons.FaGreaterThan className='shadow bg-white rounded-full' size={12} color='black'/></button>


                            </div>

                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default HomeNews