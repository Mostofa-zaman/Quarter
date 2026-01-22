import React from 'react'
import Container from '../CommonComponents/Container'
import sketch from '../../assets/image/sketch.png'

const items = ["The Studio", "Deluxe Portion", "Penthouse", "Top Garden", "Double Height"];

const HomePlan = () => {
    return (
        <section className='py-10'>
            <Container>
                {/* Header */}
                <div className="text-center px-4">
                    <div className="bg-[#fff0ed] w-40 h-10 flex justify-center items-center rounded-2xl mx-auto">
                        <p className='text-[16px] text-[#FF5A3C] font-bold font-Nunito_sans'>Apartment Sketch</p>
                    </div>
                    <h1 className='text-2xl md:text-[48px] font-poppins_sans font-bold mt-3'>Apartments Plan</h1>

                    {/* Tabs */}
                    <div className="mt-6 overflow-x-auto">
                        <div className="flex gap-6 md:gap-14 w-max mx-auto">
                            {items.map((item, i) => (
                                <h4 key={i} className="whitespace-nowrap hover:text-[#FF5A3C] border-b border-transparent hover:border-[#FF5A3C] py-1 font-poppins_sans font-bold text-[16px] cursor-pointer">
                                    {item}
                                </h4>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 pt-10 pb-10 items-center">
                    {/* Left Content */}
                    <div className="bg-[#FF5A3C] text-white rounded px-6 md:px-10 py-8">
                        <h3 className='font-poppins_sans font-bold text-2xl md:text-[30px]'>Deluxe Portion</h3>
                        <p className='font-Nunito_sans font-medium text-base md:text-[16px] pt-2 pb-6 md:pb-7 max-w-full md:max-w-[451px]'>
                            Enimad minim veniam quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet consectetur adipisicing elit sedo eiusmod tempor. Incididunt labore et dolore magna aliqua. sed ayd minim veniam.
                        </p>

                        {/* Details */}
                        <div className="space-y-4">
                            <h4 className='font-poppins_sans font-normal text-[16px]'>
                                Total Area: <span className='font-medium text-[15px]'>2800 Sq. Ft</span>
                            </h4>
                            <h4 className='font-poppins_sans font-normal text-[16px]'>
                                Bedroom: <span className='font-medium text-[15px]'>150 Sq. Ft</span>
                            </h4>
                            <h4 className='font-poppins_sans font-normal text-[16px]'>
                                Bathroom: <span className='font-medium text-[15px]'>45 Sq. Ft</span>
                            </h4>
                            <h4 className='font-poppins_sans font-normal text-[16px]'>
                                Smoking/Pets: <span className='font-medium text-[15px]'>Allowed</span>
                            </h4>
                            <h4 className='font-poppins_sans font-normal text-[16px]'>
                                Parking Available: <span className='font-medium text-[15px]'>650 Sq. Ft</span>
                            </h4>
                            <h4 className='font-poppins_sans font-normal text-[16px]'>
                                Lounge: <span className='font-medium text-[15px]'>$4,500</span>
                            </h4>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="flex justify-center">
                        <img src={sketch} alt="Apartment Sketch" className="w-full max-w-md object-contain" />
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default HomePlan
