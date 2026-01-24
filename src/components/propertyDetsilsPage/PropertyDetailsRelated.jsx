import React from "react";
import Container from "../CommonComponents/Container";
import PropertyCard from "../reusable/PropertyCard";

const PropertyDetailsRelated = () => {
  return (
    <section className="pb-24 md:pb-40">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[70%_30%] gap-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <PropertyCard />
            <PropertyCard />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PropertyDetailsRelated;
