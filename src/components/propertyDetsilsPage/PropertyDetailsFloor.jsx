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
    <section className="pb-40">
      <Container>
        <div className="grid grid-cols-[70%30%]">
          <div className="">
            <div className="w-full max-w-6xl mx-auto px-6 py-10">
              {/* Tabs */}
              <div className="flex gap-10 text-lg font-medium mb-10">
                <button className="relative pb-1 group">
                  First Floor
                  <span className="absolute left-0 -bottom-0.5 h-[2px] w-1/2 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                </button>
                <button className="relative pb-1 group">
                  Second Floor
                  <span className="absolute left-0 -bottom-0.5 h-[2px] w-1/2 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                </button>
                <button className="relative pb-1 group">
                  Third Floor
                  <span className="absolute left-0 -bottom-0.5 h-[2px] w-1/2 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                </button>
                <button className="relative  pb-1 group">
                  Top Garden
                  <span className="absolute left-0 -bottom-0.5 h-[2px] w-1/2 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                </button>
              </div>

              {/* Main Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Image */}
                <div className="flex justify-center">
                  <img
                    src={floor} // এখানে তোমার দেওয়া ব্লু-লাইন floor plan image বসাবে
                    alt="Floor Plan"
                    className="w-full max-w-md"
                  />
                </div>

                {/* Right Text */}
                <div className="items-center py-10">
                  <h2 className="text-3xl font-semibold text-gray-800 mb-4">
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

              {/* Bottom Info Box */}
              <div className="bg-gray-100 rounded-xl p-8 mt-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left side */}
                  <div className="flex flex-col gap-6">
                    <div className="flex justify-between text-gray-700">
                      <span className="font-semibold">Total Area</span>
                      <span className="font-light border-b border-dotted border-gray-400 w-40"></span>
                      <span>2800 Sq. Ft</span>
                    </div>

                    <div className="flex justify-between text-gray-700">
                      <span className="font-semibold">Bedroom</span>
                      <span className="font-light border-b border-dotted border-gray-400 w-40"></span>
                      <span>2800 Sq. Ft</span>
                    </div>
                  </div>

                  {/* Right side */}
                  <div className="flex flex-col gap-6">
                    <div className="flex justify-between text-gray-700">
                      <span className="font-semibold">Smokings</span>
                      <span className="font-light border-b border-dotted border-gray-400 w-40"></span>
                      <span>Not Allowed</span>
                    </div>

                    <div className="flex justify-between text-gray-700">
                      <span className="font-semibold">Lounge</span>
                      <span className="font-light border-b border-dotted border-gray-400 w-40"></span>
                      <span>650 Sq. Ft</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="">
            
             <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm">
                           {/* Header */}
                           <h2 className="text-xl font-semibold text-gray-800 mb-11 pt-12 flex items-center">
                             <span className="w-1 h-5 bg-orange-500 mr-2 rounded"></span>
                             Latest Properties
                           </h2>
           
                           {/* List */}
                           <div className="space-y-15">
                             {properties.map((item, index) => (
                               <div key={index} className="flex items-start space-x-3">
                                 {/* Image Placeholder */}
                                 <div className="w-30 h-20 bg-gray-300 rounded">
                                   <img className="w-full h-full p-1.5" src={galleryone} alt="" />
                                 </div>
           
                                 {/* Text */}
                                 <div className="py-">
                                   <p className=" text-gray-400 font-bold">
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
