import React from 'react'
import Container from '../CommonComponents/Container'
import leadingone from '../../assets/image/leading.png'
import leadingtwo from '../../assets/image/leadingimgtwo.png'
import shape from '../../assets/image/shape.png'
import { icons } from '../helpers/IconProvider'

const HomeLeading = () => {
    return (
        <section className='py-10'>
            <Container>

                {/* Search Filters */}
                <div className="mb-10">
                    <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full shadow p-4 md:p-6 bg-white rounded-lg">
                        <select className='bg-gray-50 px-4 py-2 md:px-5 md:py-3 border-2 border-[#FF5A3C] rounded outline-none w-full md:w-auto'>
                            <option>Choose</option>
                            <option>Area</option>
                            <option>Property</option>
                            <option>Property Type</option>
                            <option>Property Status</option>
                        </select>
                        <select className='bg-gray-50 px-4 py-2 md:px-5 md:py-3 border-2 border-[#FF5A3C] rounded outline-none w-full md:w-auto'>
                            <option>Area</option>
                            <option>Choose</option>
                            <option>Property</option>
                            <option>Property Type</option>
                            <option>Property Status</option>
                        </select>
                        <select className='bg-gray-50 px-4 py-2 md:px-5 md:py-3 border-2 border-[#FF5A3C] rounded outline-none w-full md:w-auto'>
                            <option>Property</option>
                            <option>Area</option>
                            <option>Property</option>
                            <option>Property Type</option>
                            <option>Property Status</option>
                        </select>

                        <div className="flex gap-4 md:gap-6 items-center">
                            <icons.FaSliders color='red' size={20} />
                            <button className='bg-[#ff5a3c] hover:bg-black duration-200 text-white font-Nunito_sans font-bold py-2 md:py-3 px-4 md:px-6 rounded w-full md:w-auto'>
                                FIND NOW
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className='grid grid-cols-1 lg:grid-cols-[45%55%] gap-6 md:gap-10 items-center'>

                    {/* Left Side Images */}
                    <div className='flex justify-center'>
                        <div className='bg-[#7770703c] rounded relative p-3 w-full max-w-md md:max-w-full'>
                            <img src={leadingone} alt="Leading One" className="relative z-50 mx-auto" />
                            <img src={shape} alt="Shape" className="absolute -left-4 -top-4 z-40 w-16 md:w-auto" />
                            <img src={leadingtwo} alt="Leading Two" className="absolute -left-4 bottom-3 z-50 w-16 md:w-auto" />

                            <icons.FaRegCirclePlay className="absolute bottom-10 left-1/2 -translate-x-1/2 text-red-500 text-4xl md:text-[60px] z-50" />

                            <div className="bg-[#00000077] absolute top-10 left-1/2 -translate-x-1/2 px-4 py-2 rounded text-center">
                                <span className='font-poppins_sans font-bold text-3xl md:text-[60px] text-white'>25+</span>
                                <p className='font-poppins_sans font-medium text-base md:text-[23px] text-white mt-1'>
                                    years Of Experience
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side Text */}
                    <div>
                        <div className="text-center lg:text-left">
                            <div className="bg-[#fff0ed] w-[130px] h-10 flex justify-center items-center rounded-2xl mx-auto lg:mx-0">
                                <p className='text-[16px] text-[#FF5A3C] font-bold font-Nunito_sans'>About Us</p>
                            </div>
                            <h1 className='text-2xl md:text-[42px] font-poppins_sans font-bold mt-3'>
                                The Leading Real Estate <br /> Rental Marketplace
                            </h1>
                            <p className='font-Nunito_sans text-base md:text-[16px] mt-3'>
                                Over 39,000 people work for us in more than 70 countries all over the world.
                            </p>
                            <p className='font-Nunito_sans text-base md:text-[16px] mt-1'>
                                This breadth of global coverage, combined with specialist services
                            </p>

                            {/* Feature Icons */}
                            <div className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-10 mt-4">
                                <div className="flex items-center gap-2 md:gap-4">
                                    <div className="bg-[#00000038] hover:bg-[#FF5A3C] p-2 rounded-full duration-200">
                                        <icons.FaHome />
                                    </div>
                                    <h3 className='font-Nunito_sans font-bold text-[16px]'>Smart Home Design</h3>
                                </div>

                                <div className="flex items-center gap-2 md:gap-4">
                                    <div className="bg-[#00000038] hover:bg-[#FF5A3C] p-2 rounded-full duration-200">
                                        <icons.GiVolcano />
                                    </div>
                                    <h3 className='font-Nunito_sans font-bold text-[16px]'>Beautiful Scene Around</h3>
                                </div>

                                <div className="flex items-center gap-2 md:gap-4">
                                    <div className="bg-[#00000038] hover:bg-[#FF5A3C] p-2 rounded-full duration-200">
                                        <icons.FaHeartCirclePlus />
                                    </div>
                                    <h3 className='font-Nunito_sans font-bold text-[16px]'>Exceptional Lifestyle</h3>
                                </div>

                                <div className="flex items-center gap-2 md:gap-4">
                                    <div className="bg-[#00000038] hover:bg-[#FF5A3C] p-2 rounded-full duration-200">
                                        <icons.MdPayment />
                                    </div>
                                    <h3 className='font-Nunito_sans font-bold text-[16px]'>Complete 24/7 Security</h3>
                                </div>
                            </div>

                            {/* Quote Box */}
                            <div className="max-w-full md:max-w-[500px] py-4 border-l-4 bg-[#00000008] border-[#ff5a3c] pl-4 mt-6">
                                <h3 className='font-Nunito_sans text-[16px] md:text-[18px] text-[#5C727D]'>
                                    "Enimad minim veniam quis nostrud exercitation"
                                </h3>
                                <h3 className='font-Nunito_sans text-[16px] md:text-[18px] text-[#5C727D]'>
                                    llamco laboris. Lorem ipsum dolor sit amet"
                                </h3>
                            </div>

                            {/* Know More Button */}
                            <div className="mt-6">
                                <button className='bg-[#ff5a3c] hover:bg-black duration-200 text-white font-Nunito_sans font-bold py-3 md:py-5 px-4 md:px-8 rounded w-full md:w-auto'>
                                    Know More
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </Container>
        </section>
    )
}

export default HomeLeading
