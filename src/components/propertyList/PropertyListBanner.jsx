import Container from "../CommonComponents/Container";
import PropertyBannersReusable from "../reusable/PropertyBannersReusable";

const PropertyListBanner = () => {
  return (
    <section className="bg-sky-200 py-8 sm:py-12 md:py-16">
      <Container>
        <PropertyBannersReusable
          title="Properties List"
          pera="Pages"
          peratwo="Properties List"
        />
      </Container>
    </section>
  );
};

export default PropertyListBanner;
