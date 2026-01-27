import React from "react";
import Container from "../CommonComponents/Container";
import PropertyBannersReusable from "../reusable/PropertyBannersReusable";

const AgentBanner = () => {
  return (
    <section className="py-10 sm:py-12 md:py-16 bg-sky-200">
      <Container>
        <div className="flex justify-center text-center px-2">
          <PropertyBannersReusable
            title="Agent page"
            pera="Pages"
            peratwo="Agent page"
          />
        </div>
      </Container>
    </section>
  );
};

export default AgentBanner;
