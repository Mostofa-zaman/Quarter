import React from "react";
import Container from "../CommonComponents/Container";
import PropertyBannersReusable from "../reusable/PropertyBannersReusable";

const PropertyDetailsBanner = () => {
  return (
    <section className="bg-amber-50 ">
      <Container>
        <div className="py-6 sm:py-10 md:py-1 ">
          <PropertyBannersReusable
            title="Properties Details"
            pera="Pages"
            peratwo="Properties Details"
          />
        </div>
      </Container>
    </section>
  );
};

export default PropertyDetailsBanner;
