import React from "react";
import Container from "../CommonComponents/Container";
import galleryone from "../../assets/image/featureimgone.png";
import gallerytwo from "../../assets/image/featureimgthree.png";
import gallerythree from "../../assets/image/newsthree.png";

const properties = [
  {
    price: "$320,000",
    title: "Neue Dimensionen im Schrägdach",
  },
  {
    price: "$750,000",
    title: "Langs Beach House",
  },
  {
    price: "$580,000",
    title: "Eaton Garth Penthouse",
  },
  {
    price: "$580,000",
    title: "Eaton Garth Penthouse",
  },
];
const PropertyDiscriptionGallery = () => {
  return (
    <section className="py-10 mb-20">
      <Container>
        <div className="">
          <div className="">
            <h3 className="border-l border-orange-300 pl-2 mt-4 font-poppins_sans font-bold text-[22px]">
              From Our Gallery
            </h3>
          </div>
          <div className="grid grid-cols-[69%30%] gap-10 justify-between">
            <div className="grid grid-cols-[45%55%] gap-4">
              <div className="">
                <div className="pb-8">
                  <picture>
                    <img className="w-full" src={galleryone} alt="" />
                  </picture>
                </div>
                <div className="">
                  <picture>
                    <img className="w-full" src={gallerytwo} alt="" />
                  </picture>
                </div>
              </div>

              <div className="bg-[#000000b2]">
                <picture>
                  <img className="w-full h-[608px]" src={gallerythree} alt="" />
                </picture>
              </div>
            </div>
            <div className="">
              <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm">
                {/* Header */}
                <h2 className="text-xl font-semibold text-gray-800 mb-8 pt-8 flex items-center">
                  <span className="w-1 h-5 bg-orange-500 mr-2 rounded"></span>
                  Latest Properties
                </h2>

                {/* List */}
                <div className="space-y-12">
                  {properties.map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      {/* Image Placeholder */}
                      <div className="w-20 h-20 bg-gray-300 rounded">
                        <img className="w-full h-full" src={galleryone} alt="" />
                      </div>

                      {/* Text */}
                      <div className="py-">
                        <p className="text-orange-500 font-bold">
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
        </div>
      </Container>
    </section>
  );
};

export default PropertyDiscriptionGallery;
