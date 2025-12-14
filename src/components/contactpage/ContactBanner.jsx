import React from 'react'
import Container from '../CommonComponents/Container'
import PropertyBannersReusable from '../reusable/PropertyBannersReusable'

const ContactBanner = () => {
  return (
    <section>
        <Container>
            <div className="">
                <PropertyBannersReusable title="Contact Us" pera="Pages" peratwo="Contact Us"/>
            </div>
        </Container>
    </section>
  )
}

export default ContactBanner