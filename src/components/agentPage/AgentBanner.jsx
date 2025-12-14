import React from 'react'
import Container from '../CommonComponents/Container'
import PropertyBannersReusable from '../reusable/PropertyBannersReusable'

const AgentBanner = () => {
  return (
    <section className='bg-sky-200'>
        <Container>
            <div className="">
                <PropertyBannersReusable title="Agent page" pera="Pages" peratwo="Agent page"/>
            </div>
        </Container>
    </section>
  )
}

export default AgentBanner