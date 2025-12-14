import React from 'react'
import banimg from '../../assets/image/abbanimg.png'
import { icons } from '../helpers/IconProvider'
const PropertyBannersReusable = ({title ,pera , peratwo}) => {
  return (
   <div className="flex items-center ">
                    <div className="w-1/2">

                      <div className="pt-[340px] pb-[180px]">
                          <h1 className='lg:text-[48px] text-[38px]   font-bold text-[#0A2C3D] font-poppins_sans'>{title}</h1>
                        <div className="flex items-center gap-2  ">
                            <span><icons.FaHome size={18} color='red' /></span>
                            <p className='font-Nunito_sans text-[18px] font-normal flex items-center justify-center gap-2'>{ pera} <icons.FaGreaterThan size={14} />{peratwo}</p>
                        </div>
                      </div>
                    </div>
                    <div className="w-1/2 pl-50">
                        <div className="">
                            <picture>
                                <img className='max-w-full' src={banimg} alt="" />
                            </picture>

                        </div>

                    </div>
                </div>

  )
}

export default PropertyBannersReusable