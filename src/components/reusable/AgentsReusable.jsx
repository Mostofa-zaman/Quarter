import React from 'react'
import { icons } from '../helpers/IconProvider'

const AgentsReusable = ({ title, pera, img }) => {
  return (
    <div className="flex justify-center px-4">
      <div className="relative bg-[#7770703c] rounded-xl p-4 max-w-[360px] w-full">

        {/* Agent Image */}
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
          flex items-center gap-4 p-4
        ">
          
          {/* Social Bar */}
          <div className="bg-[#FF5A3C] w-9 h-[100px] rounded flex flex-col items-center justify-center gap-3">
            <icons.FaFacebookF className="text-white text-sm" />
            <icons.CiTwitter className="text-white text-sm" />
            <icons.FaPinterestP className="text-white text-sm" />
          </div>

          {/* Text */}
          <div className="text-left">
            <h4 className="font-poppins_sans font-bold text-[16px] text-gray-900">
              {title}
            </h4>
            <p className="font-Nunito_sans text-[14px] text-gray-500">
              {pera}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AgentsReusable
