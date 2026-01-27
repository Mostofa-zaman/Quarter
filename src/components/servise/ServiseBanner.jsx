import React from 'react'
import Container from '../CommonComponents/Container'
import PropertyBannersReusable from '../reusable/PropertyBannersReusable'

const ServiseBanner = () => {
  return (
    <section className="bg-sky-200 py-16">
      <Container>
        <PropertyBannersReusable
          title="Service Page"
          pera="Pages"
          peratwo="Service"
        />
      </Container>
    </section>
  )
}

export default ServiseBanner
