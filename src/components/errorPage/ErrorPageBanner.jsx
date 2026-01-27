import React from "react";
import Container from "../CommonComponents/Container";
import PropertyBannersReusable from "../reusable/PropertyBannersReusable";

const ErrorPageBanner = () => {
  return (
    <section className="py-10 sm:py-12 md:py-16">
      <Container>
        <div className="flex justify-center text-center px-2">
          <PropertyBannersReusable
            title="Error Page"
            pera="Pages"
            peratwo="Error Page"
          />
        </div>
      </Container>
    </section>
  );
};

export default ErrorPageBanner;
