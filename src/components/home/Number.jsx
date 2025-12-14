import React from 'react'
import Container from '../CommonComponents/Container'
import numone from '../../assets/image/numone.png'
import numtwo from '../../assets/image/numtwo.png'
import numthree from '../../assets/image/numthree.png'
import numfour from '../../assets/image/numfour.png'
import NumberReusable from '../reusable/NumberReusable'

const Number = () => {
  return (
    <section className='bg-[#F6F5FC] py-10'>
        <Container>
            <div className="flex gap-10">
                <NumberReusable num='560' pera='Total Area Sq' img={numone}/>
                <NumberReusable num='197' pera='Apartments Sold' img={numtwo}/>
                <NumberReusable num='268' pera='Total Constructions' img={numthree}/>
                <NumberReusable num='340' pera='Apartio Rooms' img={numfour}/>
               
            </div>
        </Container>
    </section>
  )
}

export default Number