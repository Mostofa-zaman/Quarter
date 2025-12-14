import React from 'react'
import Container from '../CommonComponents/Container'
import PropertyCard from "../reusable/PropertyCard";
const PropertyDetailsRelated = () => {
  return (
    <section className='pb-40'>
        <Container>
            <div className="grid grid-cols-[70%50%] ">

              <div className="grid grid-cols-2">
                  <PropertyCard/>
                <PropertyCard/>
              </div>
            </div>
        </Container>
    </section>
  )
}

export default PropertyDetailsRelated