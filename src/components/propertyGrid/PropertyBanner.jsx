import React from 'react'




import Container from '../CommonComponents/Container'


import PropertyBannersReusable from '../reusable/PropertyBannersReusable'

const PropertyBanner = () => {
    return (

        <section className='bg-[#a4a4d1]  '>
            <Container>
                     
                <PropertyBannersReusable title="Properties List" pera="Pages" peratwo="Properties List"/>
            </Container>
        </section>

    )
}

export default PropertyBanner