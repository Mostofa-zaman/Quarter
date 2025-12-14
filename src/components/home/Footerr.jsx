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

                <div className="-pt-5  items-center -translate-y-30">
                    <div className="py-10 justify-between px-15 flex  bg-[#ff5a3c] ">
                        <div className="">
                            <h2 className='font-poppins_sans font-bold text-[36px] text-white'>looking for a dream home?</h2>
                            <p className='font-Nunito_sansfont-normal text-[18px] text-white'>We help you make the dream of new house a reality</p>
                        </div>



                        <div className="">
                            <button className='bg-white items-center   font-Nunito_sans font-bold  py-8 px-15 rounded '>
                                <a className='flex gap-4 items-center text-red-500' href="">Explore Properties<icons.FaArrowRightLong /></a>
                            </button>
                        </div>

                    </div>
                </div>
                <div className="grid grid-cols-3">
                    <div className="">
                        <h4 className='font-poppins_sans font-bold text-[20px]  text-white'>About Us.</h4>
                        <p className='max-w-[315px] font-Nunito_sansfont-normal text-[16px] text-white'>orporate clients and leisure travelers has
                            been relying on Groundlink for dependable
                            safe, and professional chauffeured car
                            service in major cities across World. Indeed
                            it has been more than one decade and five
                            years that Groundlink</p>
                        <div className="flex gap-8 pt-10">
                            <div className="shadow bg-white w-6 h-6 rounded-full items-center justify-center flex ">
                                <icons.FaFacebookF />
                            </div>
                            <div className="shadow bg-white w-6 h-6 rounded-full items-center justify-center flex ">
                                <icons.CiTwitter />
                            </div>
                            <div className="shadow bg-white w-6 h-6 rounded-full items-center justify-center flex ">
                                <icons.FaVimeoV />
                            </div>
                            <div className="shadow bg-white w-6 h-6 rounded-full items-center justify-center flex ">
                                <icons.FaPinterestP />
                            </div>



                        </div>
                    </div>
                    <div className=" grid grid-cols-2 gap-4">
                        <div className='flex flex-col gap-4'>
                            <h4 className="font-poppins_sans text-white font-bold text-[18px]">
                                Useful Links
                            </h4>

                            {data.map((item, i) => (
                                <p
                                    key={i}
                                    className="font-Nunito_sans font-normal text-[16px] text-[#ffffff8d]"
                                >
                                    {item}
                                </p>
                            ))}
                        </div>
                        <div className="flex flex-col gap-4 ">
                            <h4 className="font-poppins_sans text-white font-bold text-[18px]">
                                Help?
                            </h4>

                            {help.map((item, i) => (
                                <p
                                    key={i}
                                    className="font-Nunito_sans font-normal text-[16px] text-[#ffffff8d]"
                                >
                                    {item}
                                </p>
                            ))}

                        </div>
                    </div>
                    <div className="">

                        <div className=" flex items-center gap-2">
                            <picture>
                                <img src={logo} alt="" />
                            </picture>
                            <h1 className='font-poppins_sans font-bold text-[30px] text-white'> Quarter</h1>
                        </div>
                        <p className='w-80 py-7 font-Nunito_sans font-normal text-[16px] text-[#c2babae9]'>We are a team of designers and developers
                            create high quality Magento, Prestashop, </p>
                        <p className='flex items-center gap-2 text-[#c2babae9] pb-10'><icons.FaLocationDot />254 Lillian Blvd, Holbrook</p>
                        <div className="relative w-full max-w-md ">

                            <input
                                className="bg-white py-4  px-4 pr-20 w-[350px] rounded"
                                type="text"
                                placeholder="Enter email address"
                            />

                            <button
                                className="bg-amber-500 py-2 px-4 absolute right-25 top-1/2 -translate-y-1/2 rounded text-white"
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