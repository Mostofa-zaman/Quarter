import React from "react";
import Container from "../CommonComponents/Container";
import location from '../../assets/image/featureimgthree.png'
const PropertyLocation = () => {
  const googleMapsURL =
    "https://www.google.com/maps/@23.6753367,89.8103539,10z?entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D"; // এখানে তোমার আসল লোকেশন লিংক বসাবে
  return (
    <section className="pb-40">
      <Container>
        <div className="grid grid-cols-[70%30%] gap-10">
          <div className="">
            <div className=" pb-10">
              <h3 className="border-l border-orange-300 pl-2 mt-4 font-poppins_sans font-bold text-[22px]">
                Location
              </h3>
            </div>

            <div className="w-full">
              <div className="relative w-full h-[400px] bg-gray-300 rounded-lg flex items-center justify-center">
                {/* Street View Button */}
                <a
                  href={googleMapsURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 right-3 bg-white shadow px-6 py-2 text-sm rounded"
                >
                  Street View
                </a>

                {/* Location Pin */}
                <div className="w-5 h-5 bg-red-500 rounded-full border-4 border-red-300 relative z-10"></div>
              </div>
            </div>
          </div>
          <div className="">
            <div className="w-full max-w-sm bg-white shadow-md rounded-xl p-6">
              {/* Title */}
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <span className="h-5 w-1 bg-orange-500 rounded"></span>
                Popular properties
              </h2>

              {/* Image Placeholder */}
              <div className="w-full h-68 bg-gray-300 rounded-lg mt-4">
                <img className="h-full" src={location } alt="" />
              </div>

              {/* Price */}
              <p className="text-orange-500 font-semibold text-lg mt-4">
                $ 349,00
                <span className="text-sm text-gray-600 font-normal">
                  /Month
                </span>
              </p>

              {/* Property Name */}
              <h3 className="text-lg font-semibold text-gray-900 mt-1">
                New Apartment Nice View
              </h3>

              {/* Location */}
              <p className="text-sm text-gray-600 flex items-center gap-1 mt-2">
                <span className="text-red-500 text-lg">📍</span>
                Belmont Gardens, Chicago
              </p>

              {/* Info Row */}
              <div className="flex items-center text-sm text-gray-700 gap-4 mt-4">
                <span className="flex items-center gap-1">
                  <b>3</b> Bedrooms
                </span>

                <span className="flex items-center gap-1">
                  <b>2</b> Beedrooms
                </span>

                <span className="flex items-center gap-1">
                  <b>3450</b> Sq Ft
                </span>
              </div>

              {/* Bottom Dots */}
              <div className="flex items-center justify-center gap-2 mt-10">
                <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
                <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
                <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
                <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PropertyLocation;
