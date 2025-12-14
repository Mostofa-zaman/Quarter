import React from 'react'
import Container from '../CommonComponents/Container'
import leadingone from '../../assets/image/leading.png'
import leadingtwo from '../../assets/image/leadingtwo.png'
import leadingthree from '../../assets/image/leadingthree.png'
import { icons } from '../helpers/IconProvider'
import AgentsReusable from '../reusable/AgentsReusable'
const Agents = () => {
    return (
        <section className='py-10'>
            <Container>
                <div className="">
                    <div className="text-center">
                        <h1 className='font-poppins_sans font-bold text-[45px]'>Property Agents</h1>
                        <p className='font-Nunito_sans  font-normal text-[16px]'>Lorem ipsum dolor sit amet, consectetur adipisicing</p>
                    </div>

                    <div className="grid grid-cols-3">

                      
                            <AgentsReusable title='Nayem Mahmud' pera='Real Estate Broker' img={leadingone}/>
                            <AgentsReusable title='Saidul Islam Sajid' pera='Selling Agents' img={leadingtwo}/>
                            <AgentsReusable title='Tahmina Rummi' pera='Property Seller' img={leadingthree}/>
                       

                    </div>
                </div>
            </Container>
        </section>
    )
}

export default Agents