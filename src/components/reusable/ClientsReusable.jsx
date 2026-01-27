import React from 'react'
import { icons } from '../helpers/IconProvider'

const ClientsReusable = ({ img }) => {
  return (
    <div className="flex justify-center px-4">
      <div className="relative bg-white shadow-lg rounded-xl p-8 max-w-md w-full">

        {/* Quote Icon */}
        <div className="absolute -top-4 left-4">
          <icons.TfiQuoteLeft size={24} color="red" />
        </div>

        {/* Review Text */}
        <p className="font-Nunito_sans font-normal text-[16px] text-gray-700 leading-relaxed mb-6">
          Recious ipsum dolor sit amet, consectetur adipisicing elit, sed do
          mod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud recious ipsum dolor sit amet, consecte
        </p>

        {/* Client Info */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
          <img
            src={img}
            alt="Client"
            className="w-20 h-20 rounded-full shadow object-cover"
          />
          <div className="text-center sm:text-left">
            <h5 className="font-Nunito_sans font-bold text-[20px] text-gray-900">
              Lee Barners
            </h5>
            <p className="font-Nunito_sans font-normal text-[14px] text-gray-500">
              SELLING AGENT
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClientsReusable
