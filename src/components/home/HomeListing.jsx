import React from 'react'
import Container from '../CommonComponents/Container'
import ListingResuable from '../reusable/ListingResuable'
import listone from '../../assets/image/listone.png'
import listtwo from '../../assets/image/listtwo.png'
import listthree from '../../assets/image/listthree.png'
import listfour from '../../assets/image/listfour.png'
import listfive from '../../assets/image/listfive.png'
import listsix from '../../assets/image/listsix.png'
import listseven from '../../assets/image/listseven.png'
import listeight from '../../assets/image/listeight.png'

const HomeListing = () => {
  const listings = [
    { title: 'Parking Space', img: listone },
    { title: 'Swimming Pool', img: listtwo },
    { title: 'Private Security', img: listthree },
    { title: 'Medical Center', img: listfour },
    { title: 'Library Area', img: listfive },
    { title: 'King Size Beds', img: listsix },
    { title: 'Smart Homes', img: listseven },
    { title: 'Kid’s Playland', img: listeight },
  ]

  return (
    <section className='py-10'>
      <Container>
        <div className="text-center mb-10">
          <div className="bg-[#fff0ed] w-40 h-10 flex justify-center items-center rounded-2xl mx-auto">
            <p className='text-[16px] text-[#FF5A3C] font-bold font-Nunito_sans'>Properties</p>
          </div>
          <h1 className='text-2xl md:text-[48px] font-poppins_sans font-bold pt-3'>Featured Listings</h1>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {listings.map((item, index) => (
            <ListingResuable key={index} title={item.title} img={item.img} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default HomeListing
