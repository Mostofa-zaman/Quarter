import React from 'react'
import Container from '../CommonComponents/Container'
import { icons } from '../helpers/IconProvider'
const Header = () => {
  return (
   <section className='bg-[#0A2C3D] z-100  fixed w-full'>
    <Container>
        <div className=" flex justify-between">
            <div className=" flex  gap-4">
                <p className='flex text-white items-center text-[16px] gap-3 pr-3 border-[#c4bcbc] border-r-1 font-NORMAL font-Nunito_sans'><icons.FaLocationDot size={20}/>254 Lillian Blvd, Holbrook</p>
           
                 <p className='flex text-white items-center text-[16px]  font-NORMAL font-Nunito_sans gap-4'> <icons.SlEnvolopeLetter size={15}/>info@santizex-site.com</p>
            </div>
            <div className="flex gap-4 items-center">
                <div className="flex gap-4">
                   <icons.FaFacebookF size={20} color='white'/>
                   <icons.CiTwitter size={20} color='white'/>
                   <icons.FaVimeoV size={20} color='white'/>
                </div>
                <div className="bg-[#FF5A3C] px-20 py-8">
                    <button className='text-white font-poppins_sans font-normal text-[18px]'>Add Listings</button>
                </div>
            </div>
        </div>
    </Container>
   </section>
  )
}

export default Header