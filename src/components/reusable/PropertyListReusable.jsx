import propertylistimg from "../../assets/image/propertylistimg.png";
import { FiHeart, FiRepeat, FiArrowUpRight } from "react-icons/fi";

const PropertyListReusable = () => {
  return (
    <div className="w-full bg-white rounded-xl shadow-md overflow-hidden flex flex-col sm:flex-row p-4 gap-4">

      {/* Left Image */}
      <div className="w-full sm:w-1/3">
        <img
          src={propertylistimg}
          className="w-full h-full object-contain rounded-lg"
          alt="property"
        />
      </div>

      {/* Right Content */}
      <div className="w-full sm:w-2/3 flex flex-col justify-between">

        {/* Top Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
          <div>
            <p className="text-orange-500 font-semibold text-sm">For Sale</p>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Dining House Big Light
            </h2>
            <p className="text-gray-500 flex items-center gap-1 mt-1 text-sm">
              📍 Belmont Gardens, Chicago
            </p>
          </div>

          <p className="text-red-500 text-xl font-bold">
            $ 349,00
            <span className="text-sm font-normal text-gray-400">/Fixed</span>
          </p>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-4 mt-3 text-gray-700 text-sm">
          <p><span className="font-bold">3</span> Bedrooms</p>
          <p><span className="font-bold">2</span> Bedrooms</p>
          <p><span className="font-bold">3450</span> Sq Ft</p>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 gap-3">

          {/* Agent */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
            <p className="text-gray-700 text-sm">Agent Pakulla</p>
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
  );
};

export default PropertyListReusable;
