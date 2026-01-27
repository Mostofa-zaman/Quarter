import React from 'react'
import { icons } from '../helpers/IconProvider'

const BlogReusable = ({ title, pera, img }) => {
  return (
    <div className="flex justify-center px-4">
      <div className="relative bg-[#7770703c] rounded-xl p-3 max-w-[380px] w-full">

        {/* Blog Image */}
        <img
          src={img}
          alt={title}
          className="w-full h-[420px] object-cover rounded-lg"
        />

        {/* Info Card */}
        <div className="
          bg-white absolute left-1/2 -bottom-16
          -translate-x-1/2
          rounded-xl shadow-lg
          w-[90%] max-w-[300px]
          p-4
        ">
          {/* Top Info */}
          <div className="flex flex-col gap-2">

            <div className="flex flex-wrap gap-2 text-gray-400 text-[13px] font-Nunito_sans font-bold">
              <span className="flex items-center gap-1 border-r-2 pr-2 border-[#FF5A3C]">
                <icons.FaCalendarAlt size={16} color="red" /> July 27, 2021
              </span>
              <span className="flex items-center gap-1">
                <icons.LuMessageCircleMore size={16} color="red" /> {pera}
              </span>
            </div>

            {/* Title */}
            <h4 className="font-poppins_sans font-bold text-[16px] text-gray-900 mt-1">
              {title}
            </h4>
          </div>
        </div>

      </div>
    </div>
  )
}

export default BlogReusable
