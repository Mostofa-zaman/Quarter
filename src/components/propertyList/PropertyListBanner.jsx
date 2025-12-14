import React from "react";
import Container from "../CommonComponents/Container";
import { icons } from "../helpers/IconProvider";

import banimg from "../../assets/image/abbanimg.png";
import PropertyBannersReusable from "../reusable/PropertyBannersReusable";

const PropertyListBanner = () => {
  return (
    <section className="bg-sky-200">
      <Container>
        <PropertyBannersReusable title="Properties List" pera="Pages" peratwo="Properties List"/>
      </Container>
    </section>
  );
};

export default PropertyListBanner;
