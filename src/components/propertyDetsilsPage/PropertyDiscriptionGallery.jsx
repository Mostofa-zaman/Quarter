import React from "react";
import Container from "../CommonComponents/Container";
import galleryone from "../../assets/image/featureimgone.png";
import gallerytwo from "../../assets/image/featureimgthree.png";
import gallerythree from "../../assets/image/newsthree.png";

const properties = [
  { price: "$320,000", title: "Neue Dimensionen im Schrägdach" },
  { price: "$750,000", title: "Langs Beach House" },
  { price: "$580,000", title: "Eaton Garth Penthouse" },
  { price: "$580,000", title: "Eaton Garth Penthouse" },
];

const PropertyDiscriptionGallery = () => {
  return (
    <section className="py-10 mb-20">
      <Container>
        <div className="space-y-6">
          <h3 className="border-l border-orange-300 pl-2 font-poppins_sans font-bold text-[22px]">
            From Our Gallery
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-[69%_30%] gap-6 lg:gap-10">
            {/* LEFT GALLERY */}
            <div className="grid grid-cols-1 md:grid-cols-[45%_55%] gap-4">
              <div className="space-y-4">
                <picture>
                  <img className="w-full rounded-lg" src={galleryone} alt="" />
                </picture>
                <picture>
                  <img className="w-full rounded-lg" src={gallerytwo} alt="" />
                </picture>
              </div>

              <div className="bg-[#000000b2] rounded-lg overflow-hidden">
                <picture>
                  <img
                    className="w-full h-auto lg:h-[608px] object-cover"
                    src={gallerythree}
                    alt=""
                  />
                </picture>
              </div>
            </div>

            {/* RIGHT LATEST PROPERTIES */}
            <div>
              <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm mx-auto lg:mx-0">
                {/* Header */}
                <h2 className="text-xl font-semibold text-gray-800 mb-6 pt-4 flex items-center">
                  <span className="w-1 h-5 bg-orange-500 mr-2 rounded"></span>
                  Latest Properties
                </h2>

                {/* List */}
                <div className="space-y-8">
                  {properties.map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      {/* Image Placeholder */}
                      <div className="w-20 h-20 bg-gray-300 rounded overflow-hidden flex-shrink-0">
                        <img
                          className="w-full h-full object-cover"
                          src={galleryone}
                          alt=""
                        />
                      </div>

                      {/* Text */}
                      <div className="flex flex-col justify-center">
                        <p className="text-orange-500 font-bold">{item.price}</p>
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
