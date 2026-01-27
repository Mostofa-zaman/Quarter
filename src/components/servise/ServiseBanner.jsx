import React from "react";
import Container from "../CommonComponents/Container";
import PropertyBannersReusable from "../reusable/PropertyBannersReusable";

const ServiseBanner = () => {
  return (
    <section className="bg-sky-200 py-10 sm:py-12 md:py-16">
      <Container>
        <div className="flex justify-center text-center">
          <PropertyBannersReusable
            title="Service Page"
            pera="Pages"
            peratwo="Service"
          />
        </div>
      </Container>
    </section>
  );
};

export default ServiseBanner;
