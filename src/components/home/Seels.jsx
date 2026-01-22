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
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column */}
                    <div>
                        <div className="mb-6">
                            <div className="bg-[#fff0ed] w-36 h-10 flex justify-center items-center rounded-2xl">
                                <p className='text-[16px] text-[#FF5A3C] font-bold font-Nunito_sans'>About Us</p>
                            </div>
                            <h1 className='text-2xl md:text-[44px] font-poppins_sans font-bold mt-4 mb-2.5'>Today Sells Properties</h1>
                            <p className='font-Nunito_sans text-[16px] font-normal max-w-full md:max-w-[500px]'>Houzez allows you to design unlimited panels and real estate custom forms to capture leads and keep record of all information</p>
                        </div>

                        {/* Features List */}
                        <div className='pt-6 pb-7'>
                            {items.map((text, i) => (
                                <h4 key={i} className="flex py-2 items-center gap-4 font-Nunito_sans text-[16px] font-bold">
                                    <icons.TfiLayoutLineSolid size={20} color="red" />
                                    {text}
                                </h4>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-4 md:gap-6 pt-6">
                            <div className="flex flex-col items-center border-r-0 sm:border-r-2 sm:border-gray-400 pr-4 sm:pr-6">
                                <span className='flex items-center gap-1 text-[16px] font-poppins_sans font-medium'>3<icons.LiaBedSolid size={20}/></span>
                                <h4 className='font-Nunito_sans text-[14px] font-bold'>Bedrooms</h4>
                            </div>
                            <div className="flex flex-col items-center border-r-0 sm:border-r-2 sm:border-gray-400 pr-4 sm:pr-6">
                                <span className='flex items-center gap-1 text-[16px] font-poppins_sans font-medium'>2<icons.PiBathtub size={20}/></span>
                                <h4 className='font-Nunito_sans text-[14px] font-bold'>Bathrooms</h4>
                            </div>
                            <div className="flex flex-col items-center border-r-0 sm:border-r-2 sm:border-gray-400 pr-4 sm:pr-6">
                                <span className='flex items-center gap-1 text-[16px] font-poppins_sans font-medium'>2<icons.FaCarAlt size={20}/></span>
                                <h4 className='font-Nunito_sans text-[14px] font-bold'>Car Parking</h4>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className='flex items-center gap-1 text-[16px] font-poppins_sans font-medium'>3450<icons.BsBoxArrowUpRight size={20}/></span>
                                <h4 className='font-Nunito_sans text-[14px] font-bold'>Square Ft</h4>
                            </div>
                        </div>

                        {/* Small Images */}
                        <div className="flex flex-wrap gap-4 mt-6">
                            <div className="p-2 shadow w-1/2 sm:w-32 md:w-36">
                                <img className='w-full h-full object-cover' src={seelsimg} alt="" />
                            </div>
                            <div className="p-2 shadow w-1/2 sm:w-32 md:w-36">
                                <img className='w-full h-full object-cover' src={seelstwo} alt="" />
                            </div>
                            <div className="p-2 shadow w-1/2 sm:w-32 md:w-36">
                                <img className='w-full h-full object-cover' src={seelsimg} alt="" />
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <img className='w-full h-auto object-cover' src={rightone} alt="" />
                        </div>
                        <div className="flex flex-col gap-4">
                            <img className='w-full h-64 md:h-[332px] object-cover' src={righttwo} alt="" />
                            <img className='w-full h-64 md:h-[332px] object-cover' src={rightthree} alt="" />
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default Seels
