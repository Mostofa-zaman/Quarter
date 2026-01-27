import React from "react";
import Container from "../CommonComponents/Container";
import leadingone from "../../assets/image/leading.png";
import leadingtwo from "../../assets/image/leadingtwo.png";
import leadingthree from "../../assets/image/leadingthree.png";
import AgentsReusable from "../reusable/AgentsReusable";

const Agents = () => {
  return (
    <section className="py-10 sm:py-14 md:py-20">
      <Container>
        <div>
          {/* Heading */}
          <div className="text-center px-2 mb-6 sm:mb-8 md:mb-10">
            <h1 className="font-poppins_sans font-bold text-[28px] sm:text-[34px] md:text-[45px]">
              Property Agents
            </h1>
            <p className="font-Nunito_sans font-normal text-[14px] sm:text-[15px] md:text-[16px] mt-2">
              Lorem ipsum dolor sit amet, consectetur adipisicing
            </p>
          </div>

          {/* Agents Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
            <AgentsReusable
              title="Nayem Mahmud"
              pera="Real Estate Broker"
              img={leadingone}
            />
            <AgentsReusable
              title="Saidul Islam Sajid"
              pera="Selling Agents"
              img={leadingtwo}
            />
            <AgentsReusable
              title="Tahmina Rummi"
              pera="Property Seller"
              img={leadingthree}
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Agents;
