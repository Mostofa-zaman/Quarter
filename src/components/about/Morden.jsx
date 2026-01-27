import React from "react";
import Container from "../CommonComponents/Container";
import sketch from "../../assets/image/sketch.png";

const items = [
  "The Studio",
  "Penthouse",
  "Penthouse",
  "Top Garden",
  "Deluxe Portion",
];

const Morden = () => {
  return (
    <section className="py-10">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[60%40%] gap-10">
          {/* LEFT CONTENT */}
          <div className="shadow p-5 sm:p-10">
            <h1 className="font-poppins_sans font-bold text-[32px] sm:text-[42px] max-w-[465px]">
              Your Perfect & Modern Living Space Waits!
            </h1>

            <p className="font-Nunito_sans pt-[22px] font-normal text-[16px] max-w-[585px]">
              Sed perspiciatis unde omnis iste natus error sit voluptatem
              laudantium totam rem aperiam eaqu ipsa quae ab illo inventore
              veritatis met quasis.
            </p>

            <div className="flex flex-col xl:flex-row gap-8 xl:gap-11 pt-[39px]">
              {/* LIST */}
              <div className="space-y-2 pt-0 xl:pt-10">
                {items.map((item, i) => (
                  <h4
                    key={i}
                    className="py-2 font-poppins_sans font-bold text-[16px]"
                  >
                    {item}
                  </h4>
                ))}
              </div>

              {/* INFO BOX */}
              <div className="text-white w-full xl:w-[506px] bg-[#FF5A3C] pt-11 pr-6 sm:pr-[74px] pb-10 pl-6 sm:pl-8 rounded">
                <h4 className="font-poppins_sans font-normal text-[16px]">
                  Total Area ......................................................
                  <span className="font-poppins_sans font-medium text-[15px]">
                    2800 Sq. Ft
                  </span>
                </h4>

                <h4 className="font-poppins_sans font-normal text-[16px] pt-[29px] pb-[29px]">
                  Floor No. ....................................................................
                  <span className="font-poppins_sans font-medium text-[15px]">
                    15
                  </span>
                </h4>

                <h4 className="font-poppins_sans font-normal text-[16px]">
                  Current Status. .................................................
                  <span className="font-poppins_sans font-medium text-[15px]">
                    Available
                  </span>
                </h4>

                <h4 className="font-poppins_sans font-normal text-[16px] pt-[29px] pb-[29px]">
                  No. Of Rooms ..............................................................
                  <span className="font-poppins_sans font-medium text-[15px]">
                    6
                  </span>
                </h4>

                <h4 className="font-poppins_sans font-normal text-[16px] pb-[29px]">
                  Parking Available ......................................................
                  <span className="font-poppins_sans font-medium text-[15px]">
                    Yes
                  </span>
                </h4>

                <h4 className="font-poppins_sans font-normal text-[16px]">
                  Price From ...........................................................
                  <span className="font-poppins_sans font-medium text-[15px]">
                    $4,500
                  </span>
                </h4>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative min-h-[300px] lg:min-h-full">
            <picture className="absolute inset-0">
              <img
                className="w-full h-full object-cover"
                src={sketch}
                alt=""
              />
            </picture>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Morden;
