import React from 'react'
import Container from '../CommonComponents/Container'
import PropertyBannersReusable from '../reusable/PropertyBannersReusable'

const FaqBanner = () => {
  return (
     <section className='bg-sky-200'>
        <Container>
            <div className="">
                <PropertyBannersReusable title="Faq page" pera="Pages" peratwo="Faq page"/>
            </div>
        </Container>
    </section>
  )
}

export default FaqBanner