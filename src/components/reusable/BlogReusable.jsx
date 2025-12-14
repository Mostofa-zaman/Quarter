import React from 'react'
import leadingone from '../../assets/image/leading.png'
import { icons } from '../helpers/IconProvider'
const BlogReusable = ({title,pera ,img}) => {
  return (
    <div>
        
         <div className='flex justify-center p-5'>
                <div className='bg-[#7770703c] rounded relative p-3'>
                    <div >
                        <picture>
                            <img className=" w-[375px] h-[450px]" src={img} alt="" />
                        </picture>
                    </div>

                    <div className="bg-white absolute -bottom-15 left-8  rounded w-[296px]  h-[130px] flex gap-10 items-center shadow">
                     
                        <div className=" ">
                            <div className="flex px-4 py-5">
                                <span className=' items-center pr-4 border-r-2 border-[#FF5A3C] flex gap-2 font-Nunito_sans  font-bold text-[13px] text-[#D0D0D9]'><icons.FaCalendarAlt size={20} color='red'/> July 27, 2021</span>
                            <p className='font-Nunito_sans  font-bold text-[13px] pl-4 flex gap-2 items-center text-[#D0D0D9]'><icons.LuMessageCircleMore size={20} color='red'/>{pera}</p>
                              
                            </div>
                            <h4 className='font-poppins_sans font-bold text-[18px] w-[270px] pr-4 px-4 '>{title}</h4>
                        </div>
                    </div>
                </div>
            </div>
    </div>
  )
}

export default BlogReusable