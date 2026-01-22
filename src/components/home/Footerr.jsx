import React from 'react'
import Container from '../CommonComponents/Container'
import { icons } from '../helpers/IconProvider'
import logo from '../../assets/image/logo.png'

const data = [
    "About",
    "News",
    "Partners",
    "Room Details",
    "Gallery",
    "Contacts",
];

const help = [
    "FAQ",
    "Term & conditions",
    "Reporting",
    "Documentation",
    "Support Policy",
    "Privacy",
];

const Footerr = () => {
    return (
        <section className='bg-[#171B2A] py-10'>
            <Container>
                {/* Top CTA Section */}
                <div className="flex flex-col md:flex-row items-center justify-between bg-[#ff5a3c] py-10 px-5 md:px-10 rounded-xl -mt-10">
                    <div className="text-center md:text-left mb-6 md:mb-0">
                        <h2 className='font-poppins_sans font-bold text-3xl md:text-4xl text-white'>
                            looking for a dream home?
                        </h2>
                        <p className='font-Nunito_sans font-normal text-lg md:text-[18px] text-white mt-2'>
                            We help you make the dream of new house a reality
                        </p>
                    </div>

                    <div>
                        <button className='bg-white font-Nunito_sans font-bold py-3 px-5 md:py-4 md:px-6 rounded flex items-center gap-2 md:gap-4'>
                            <span className='text-red-500'>Explore Properties</span>
                            <icons.FaArrowRightLong className='text-red-500' />
                        </button>
                    </div>
                </div>

                {/* Footer Main Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
                    {/* About Section */}
                    <div>
                        <h4 className='font-poppins_sans font-bold text-xl md:text-2xl text-white'>About Us.</h4>
                        <p className='max-w-full md:max-w-[315px] font-Nunito_sans font-normal text-base md:text-[16px] text-white mt-4'>
                            Corporate clients and leisure travelers has been relying on Groundlink for dependable safe, and professional chauffeured car service in major cities across World. Indeed it has been more than one decade and five years that Groundlink
                        </p>
                        <div className="flex gap-4 md:gap-8 mt-6">
                            <div className="shadow bg-white w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center">
                                <icons.FaFacebookF />
                            </div>
                            <div className="shadow bg-white w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center">
                                <icons.CiTwitter />
                            </div>
                            <div className="shadow bg-white w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center">
                                <icons.FaVimeoV />
                            </div>
                            <div className="shadow bg-white w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center">
                                <icons.FaPinterestP />
                            </div>
                        </div>
                    </div>

                    {/* Links Section */}
                    <div className="grid grid-cols-2 gap-6 md:gap-10">
                        <div className='flex flex-col gap-2'>
                            <h4 className="font-poppins_sans text-white font-bold text-lg md:text-[18px]">
                                Useful Links
                            </h4>
                            {data.map((item, i) => (
                                <p key={i} className="font-Nunito_sans font-normal text-base md:text-[16px] text-[#ffffff8d]">
                                    {item}
                                </p>
                            ))}
                        </div>
                        <div className="flex flex-col gap-2">
                            <h4 className="font-poppins_sans text-white font-bold text-lg md:text-[18px]">
                                Help?
                            </h4>
                            {help.map((item, i) => (
                                <p key={i} className="font-Nunito_sans font-normal text-base md:text-[16px] text-[#ffffff8d]">
                                    {item}
                                </p>
                            ))}
                        </div>
                    </div>

                    {/* Newsletter & Logo Section */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <img src={logo} alt="Logo" className="w-10 h-10 md:w-12 md:h-12" />
                            <h1 className='font-poppins_sans font-bold text-2xl md:text-3xl text-white'>Quarter</h1>
                        </div>
                        <p className='w-full md:w-80 py-2 md:py-4 font-Nunito_sans font-normal text-base md:text-[16px] text-[#c2babae9]'>
                            We are a team of designers and developers create high quality Magento, Prestashop,
                        </p>
                        <p className='flex items-center gap-2 text-[#c2babae9] pb-4'>
                            <icons.FaLocationDot />254 Lillian Blvd, Holbrook
                        </p>

                        {/* Newsletter Input */}
                        <div className="relative w-full max-w-full md:max-w-md">
                            <input
                                className="bg-white py-3 px-4 pr-24 w-full rounded text-sm md:text-base"
                                type="text"
                                placeholder="Enter email address"
                            />
                            <button
                                className="bg-amber-500 py-2 px-4 absolute right-1 top-1/2 -translate-y-1/2 rounded text-white text-sm md:text-base"
                            >
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default Footerr
