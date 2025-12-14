
import card from '../../assets/image/propertycardimg.png'
import { icons } from "../helpers/IconProvider";
const PropertyCard = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden w-[420px] h-[500px]">
      
      {/* Image Section */}
      <div className="relative h-56 w-full">
        <img
          src={card}
          alt="property"
          className="w-full h-full object-center"
        />

        {/* Circle Icon Top Right */}
        <div className="absolute top-4 right-4 w-8 h-8 border-2 border-white/70 rounded-full bg-white/40 backdrop-blur-sm"></div>
      </div>

      {/* Content Section */}
      <div className="p-5">

        {/* Status */}
        <p className="text-sm text-orange-500 font-semibold mb-1">For Rent</p>

        {/* Title */}
        <h3 className="text-[20px] font-semibold text-[#002B4E]">
          New Apartment Nice View
        </h3>

        {/* Location */}
        <div className="flex items-center gap-2 text-gray-600 text-sm mt-1">
          <icons.FaLocationDot className="text-orange-500 w-3 h-3" />
          <span>Belmont Gardens, Chicago</span>
        </div>

        {/* Features */}
        <div className="flex items-center gap-5 text-gray-700 text-sm mt-3">
          <div className="flex items-center gap-1">
          <span>3 Bedrooms</span>
          </div>

          <div className="flex items-center gap-1">
           <span>2 Bathrooms</span>
          </div>

          <div className="flex items-center gap-1">
            <span>3450 Sq Ft</span>
          </div>
        </div>

        {/* Bottom icons */}
        <div className="flex items-center gap-4 text-gray-600 text-lg mt-4 border-b border-gray-200 pb-6 w-full
        ">
          <icons.BsArrowsAngleContract className="cursor-pointer hover:text-orange-500 duration-150" />
          <icons.FaHeartCirclePlus className="cursor-pointer hover:text-orange-500 duration-150" />
          <icons.FaPlus size={14} className="cursor-pointer hover:text-orange-500 duration-150" />
        </div>

        {/* Price */}
        <p className="text-orange-500 font-bold text-[22px] mt-4">
          $ 349,00
          <span className="text-sm font-normal">/Month</span>
        </p>
      </div>
    </div>
  
  )
}

export default PropertyCard;







