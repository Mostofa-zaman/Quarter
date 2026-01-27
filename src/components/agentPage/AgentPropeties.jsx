import React from "react";
import Container from "../CommonComponents/Container";
import leadingthree from "../../assets/image/leadingthree.png";
import AgentsReusable from "../reusable/AgentsReusable";

const AgentPropeties = () => {
  return (
    <section className="pb-20 sm:pb-28 md:pb-40">
      <Container>
        {/* Section Heading */}
        <div className="pb-6 md:pb-8 px-2">
          <h2 className="text-center text-[28px] sm:text-[34px] md:text-[45px] font-poppins_sans font-bold">
            Property Agents
          </h2>
          <p className="text-center pt-2 font-Nunito_sans font-normal text-[14px] sm:text-[15px] md:text-[16px]">
            Lorem ipsum dolor sit amet, consectetur adipisicing
          </p>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
          <AgentsReusable title="Tahmina Rummi" pera="Property Seller" img={leadingthree} />
          <AgentsReusable title="Tahmina Rummi" pera="Property Seller" img={leadingthree} />
          <AgentsReusable title="Tahmina Rummi" pera="Property Seller" img={leadingthree} />
          <AgentsReusable title="Tahmina Rummi" pera="Property Seller" img={leadingthree} />
          <AgentsReusable title="Tahmina Rummi" pera="Property Seller" img={leadingthree} />
          <AgentsReusable title="Tahmina Rummi" pera="Property Seller" img={leadingthree} />
        </div>
      </Container>
    </section>
  );
};

export default AgentPropeties;
