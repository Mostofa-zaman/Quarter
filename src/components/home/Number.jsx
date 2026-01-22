import React from 'react'
import Container from '../CommonComponents/Container'
import numone from '../../assets/image/numone.png'
import numtwo from '../../assets/image/numtwo.png'
import numthree from '../../assets/image/numthree.png'
import numfour from '../../assets/image/numfour.png'
import NumberReusable from '../reusable/NumberReusable'

const Number = () => {
  const numbers = [
    { num: '560', pera: 'Total Area Sq', img: numone },
    { num: '197', pera: 'Apartments Sold', img: numtwo },
    { num: '268', pera: 'Total Constructions', img: numthree },
    { num: '340', pera: 'Apartio Rooms', img: numfour },
  ]

  return (
    <section className='bg-[#F6F5FC] py-10'>
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {numbers.map((item, i) => (
            <NumberReusable key={i} num={item.num} pera={item.pera} img={item.img} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Number
