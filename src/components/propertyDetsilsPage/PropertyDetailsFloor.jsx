import React from "react";
import Container from "../CommonComponents/Container";
import floor from "../../assets/image/sketch.png";
import galleryone from "../../assets/image/featureimgone.png";

const properties = [
  {
    price: "27 July,2020",
    title: "It is a long established Cont popular traditional ",
  },
  {
    price: "27 July,2020",
    title: "Contrary to popular tradi lorem ipsum is not simply ",
  },
  {
    price: "27 July,2020",
    title: "Lorem Ipsum has been the industry's standard dummy",
  },
  {
    price: "27 July,2020",
    title: "It is a long established Cont popular traditional ",
  },
];

const PropertyDetailsFloor = () => {
  return (
    <section className="pb-24 md:pb-40">
      <Container>
        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-[70%_30%] gap-10">
          
          {/* LEFT CONTENT */}
          <div>
            <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-10">
              
              {/* Tabs */}
              <div className="flex flex-wrap gap-6 sm:gap-10 text-lg font-medium mb-10">
                {["First Floor", "Second Floor", "Third Floor", "Top Garden"].map(
                  (item, index) => (
                    <button key={index} className="relative pb-1 group">
                      {item}
                      <span className="absolute left-0 -bottom-0.5 h-[2px] w-1/2 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                    </button>
                  )
                )}
              </div>

              {/* IMAGE + TEXT */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Image */}
                <div className="flex justify-center">
                  <img
                    src={floor}
                    alt="Floor Plan"
                    className="w-full max-w-md"
                  />
                </div>

                {/* Text */}
                <div className="py-4 md:py-10 text-center md:text-left">
                  <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
                    Deluxe Portion
                  </h2>

                  <p className="text-gray-600 leading-relaxed">
                    Enimad minim veniam quis nostrud exercitation ullamco
                    laboris. Lorem ipsum dolor sit amet cons aetetur adipisicing
                    elit sedo eiusmod Incididunt labore et dolore magna aliqua.
                    Ut sed ayd minim veniam.
                  </p>
                </div>
              </div>

              {/* INFO BOX */}
              <div className="bg-gray-100 rounded-xl p-6 sm:p-8 mt-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* LEFT */}
                  <div className="flex flex-col gap-6">
                    <div className="flex justify-between text-gray-700">
                      <span className="font-semibold">Total Area</span>
                      <span className="border-b border-dotted border-gray-400 flex-1 mx-4"></span>
                      <span>2800 Sq. Ft</span>
                    </div>

                    <div className="flex justify-between text-gray-700">
                      <span className="font-semibold">Bedroom</span>
                      <span className="border-b border-dotted border-gray-400 flex-1 mx-4"></span>
                      <span>2800 Sq. Ft</span>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="flex flex-col gap-6">
                    <div className="flex justify-between text-gray-700">
                      <span className="font-semibold">Smokings</span>
                      <span className="border-b border-dotted border-gray-400 flex-1 mx-4"></span>
                      <span>Not Allowed</span>
                    </div>

                    <div className="flex justify-between text-gray-700">
                      <span className="font-semibold">Lounge</span>
                      <span className="border-b border-dotted border-gray-400 flex-1 mx-4"></span>
                      <span>650 Sq. Ft</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="flex justify-center lg:justify-start">
            <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm">
              
              <h2 className="text-xl font-semibold text-gray-800 mb-8 pt-4 flex items-center">
                <span className="w-1 h-5 bg-orange-500 mr-2 rounded"></span>
                Latest Properties
              </h2>

              <div className="space-y-6">
                {properties.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    
                    <div className="w-28 h-20 bg-gray-300 rounded overflow-hidden">
                      <img
                        className="w-full h-full object-cover p-1.5"
                        src={galleryone}
                        alt=""
                      />
                    </div>

                    <div>
                      <p className="text-gray-400 font-bold text-sm">
                        {item.price}
                      </p>
                      <p className="text-gray-800 font-bold leading-tight">
                        {item.title}
                      </p>
                    </div>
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

export default PropertyDetailsFloor;
