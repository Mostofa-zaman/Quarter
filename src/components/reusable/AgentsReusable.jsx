import React from 'react'
import leadingone from '../../assets/image/leading.png'
import { icons } from '../helpers/IconProvider'
const AgentsReusable = ({title , pera , img}) => {
    return (
        <div>

            <div className='flex justify-center p-5'>
                <div className='bg-[#7770703c] rounded relative p-3'>
                    <div >
                        <picture>
                            <img className=" w-[335px] h-[460px]" src={img} alt="" />
                        </picture>
                    </div>

                    <div className="bg-white absolute -bottom-15 left-8 rounded w-[296px]  h-[130px] flex gap-10 items-center shadow">
                        <div className="pl-2.5  ">
                            <div className="bg-[#FF5A3C] w-[33px] h-[105px] rounded pt-3 px-1.5 ">

                                <icons.FaFacebookF color='white' />
                                <div className="bg-amber-50 rounded-full items-center justify-center text-center mx-auto w-5 h-5">
                                    <icons.CiTwitter className='mt-4 ' color='red' />
                                </div>
                                <icons.FaPinterestP className='mt-3.5' color='white' />
                            </div>
                        </div>
                        <div className="text-center">
                            <h4 className='font-poppins_sans font-bold text-[18px] border-b-1  '>{title}</h4>
                            <p className='font-Nunito_sans  font-normal text-[14px]'>{pera}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AgentsReusable