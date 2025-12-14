import React from 'react'
import { icons } from '../helpers/IconProvider'

const ListingResuable = ({ title, img }) => {
  return (
    <div>
      <div className="group relative shadow bg-white w-[270px] h-[250px] text-center 
        mt-10 p-5 duration-300  hover:-translate-y-5 hover:bg-[#FF5A3C]
      ">
        <picture>
          <img 
            src={img} alt="" 
            className="mx-auto group-hover:brightness-0 group-hover:invert"  />
        </picture>
        <h4 className=" gap-2 font-Nunito_sans font-bold pt-4 text-[18px] 
          group-hover:text-white">{title}</h4>

        <div className="
          flex absolute justify-center left-1/2 -bottom-4 -translate-x-1/2 
          items-center shadow w-[30px] h-[30px] rounded-full bg-white 
          group-hover:bg-white"><icons.FaArrowRightLong size={20} className="group-hover:text-[#FF5A3C]"/>
        </div>
      </div>
    </div>
  )
}

export default ListingResuable
