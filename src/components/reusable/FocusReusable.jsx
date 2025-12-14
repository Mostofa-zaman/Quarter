import React from 'react'
import focusone from '../../assets/image/focusone.png'
import { icons } from '../helpers/IconProvider'

const FocusReusable = ({title, img}) => {
    return (
        <div className="">

            <div className=" focus:outline-none focus:ring-40 duration-300  focus:ring-blue-500  shadow shadow bg-white w-[370px] h-[417px]  text-center  mt-10 p-5 ">
                <div className=" pl-18">
                    <picture>
                        <img src={img} alt="" />
                    </picture>
                </div>
                <h4 className='text-[28px] font-poppins_sans font-bold pt-[11px] pb-[15px] '>{title}</h4>
                <p className=' font-Nunito_sans font-normal text-[16px] text-[#5C727D] pb-7'>over 1 million+ homes for sale available
                    on the website, we can match you with a
                    house you will want to call home.</p>
                <div className="flex items-center justify-center ">
                    <a className=' gap-2 font-Nunito_sans font-normal text-[18px] flex  items-center text-[#FF5A3C]' href="">Find A Home <icons.FaArrowRightLong /></a>
                </div>
            </div>
        </div>
    )
}

export default FocusReusable