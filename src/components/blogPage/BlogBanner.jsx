import React from 'react'
import ContactBanner from '../contactpage/ContactBanner'
import PropertyBannersReusable from '../reusable/PropertyBannersReusable'
import Container from '../CommonComponents/Container'

const BlogBanner = () => {
  return (
    <section>
        <Container>
            <div className="">
                <PropertyBannersReusable title="Blog Details" pera="Pages" peratwo="Blog Details"/>
            </div>
        </Container>
    </section>
  )
}

export default BlogBanner