import React from "react";
import Container from "../CommonComponents/Container";

const amenities = [
  ["Air Conditioning", "Gym", "Microwave", "Swimming Pool", "WiFi"],
  ["Barbeque", "Recreation", "Wine Cellar", "Basketball Cout", "Fireplace"],
  [
    "Refrigerator",
    "Window Coverings",
    "Washer",
    "24x7 Security",
    "Indoor Game",
  ],
];

const categories = [
  "Apartment (14)",
  "Picture Stodio (14)",
  "Office (14)",
  "Luxary Vilas (14)",
  "Duplex House (14)",
];

const PropertyDetailsAmenities = () => {
  return (
    <section className="pb-20">
      <Container>
        <div className="grid grid-cols-[70%30%] gap-10">
          <div className="">
            <div className="">
              <h3 className="border-l border-orange-300 pl-2 mt-4 font-poppins_sans font-bold text-[22px]">
                Amenities
              </h3>
            </div>
            {/* ================ */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-10 pt-10">
              {amenities.map((col, colIndex) => (
                <div key={colIndex} className="space-y-8">
                  {col.map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      {/* Check Icon Box */}
                      <div className="w-5 h-5 bg-orange-500 rounded flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-3 h-3 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>

                      {/* Label */}
                      <span className="text-gray-600 text-lg">{item}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="">
            <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm">
              {/* Header */}
              <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
                <span className="w-1 h-5 bg-orange-500 mr-2 rounded"></span>
                Top Catagories
              </h2>

              {/* Category List */}
              <div className="space-y-4">
                {categories.map((item, index) => (
                  <div
                    key={index}
                    className="bg-red-50 text-gray-700 font-medium py-3 px-4 rounded-lg cursor-pointer hover:bg-red-100 transition"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PropertyDetailsAmenities;
