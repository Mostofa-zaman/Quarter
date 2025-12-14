import propertylistimg from '../../assets/image/propertylistimg.png'
import { FiHeart, FiRepeat, FiArrowUpRight } from "react-icons/fi";
const PropertyListReusable = () => {
  return (
    
          
   
     <div className="w-full  bg-white rounded-xl shadow-md overflow-hidden flex p-4 gap-4">
      
      {/* Left Image */}
      <div className="w-1/3">
        <img
          src={propertylistimg}
          className="w-full  object-contain rounded-lg"
          alt="property"
        />
      </div>

      {/* Right Content */}
      <div className="w-2/3 flex flex-col justify-between">
        
        {/* Top Row */}
        <div className="flex justify-between items-start">
          <div>
            <p className="text-orange-500 font-semibold text-sm">For Sale</p>
            <h2 className="text-2xl font-bold text-gray-900">
              Dining House Big Light
            </h2>
            <p className="text-gray-500 flex items-center gap-1 mt-1">
              📍 Belmont Gardens, Chicago
            </p>
          </div>

          <p className="text-red-500 text-xl font-bold">
            $ 349,00
            <span className="text-sm font-normal text-gray-400">/Fixed</span>
          </p>
        </div>

        {/* Features */}
        <div className="flex gap-6 mt-3 text-gray-700">
          <p><span className="font-bold">3</span> Bedrooms</p>
          <p><span className="font-bold">2</span> Bedrooms</p>
          <p><span className="font-bold">3450</span> Sq Ft</p>
        </div>

        {/* Bottom Row */}
        <div className="flex justify-between items-center mt-4">
          
          {/* Agent */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
            <p className="text-gray-700">Agent Pakulla</p>
          </div>

          {/* Icons */}
          <div className="flex gap-3 text-gray-600">
            <button className="p-2 rounded border hover:bg-gray-100">
              <FiRepeat size={18} />
            </button>
            <button className="p-2 rounded border hover:bg-gray-100">
              <FiHeart size={18} />
            </button>
            <button className="p-2 rounded border hover:bg-gray-100">
              <FiArrowUpRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default PropertyListReusable