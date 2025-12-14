import React from 'react'
import Container from '../CommonComponents/Container'
import ListingResuable from '../reusable/ListingResuable'
import listtwo from '../../assets/image/listtwo.png'
import listthree from '../../assets/image/listthree.png'
import listfour from '../../assets/image/listfour.png'
import listfive from '../../assets/image/listfive.png'
import listsix from '../../assets/image/listsix.png'
import listseven from '../../assets/image/listseven.png'
import listeight from '../../assets/image/listeight.png'
import listone from '../../assets/image/listone.png'

const HomeListing = () => {
  return (
    <section className='py-10'>
        <Container>
            <div className="">
                <div className="">
                     <div className="bg-[#fff0ed] w-40 h-10 flex flex-col mx-auto justify-center rounded-2xl">
                            <p className='text-[16px] text-center justify-center items-center text-[#FF5A3C] font-bold font-Nunito_sans mx-auto '>Properties</p>
                        </div>
                    <h1 className='text-[48px] text-center font-poppins_sans font-bold pt-3'>Featured Listings</h1>
                </div>

               <div className=" gap-4">
                 <div className=" flex justify-between ">
                    <ListingResuable title='Parking Space' img={listone}/>
                    <ListingResuable title='Swimming Pool' img={listtwo}/>
                    <ListingResuable title='Privat Security' img={listthree}/>
                    <ListingResuable title='Medical Center' img={listfour}/>
                   
                </div>
                <div className=" flex justify-between">
                     <ListingResuable title='Library Area' img={listfive}/>
                    <ListingResuable title='King Size Beds' img={listsix}/>
                    <ListingResuable title='Smart Homes' img={listseven}/>
                    <ListingResuable title='Kid’s Playland' img={listeight}/>
                </div>
               </div>
            </div>
        </Container>
    </section>
  )
}

export default HomeListing