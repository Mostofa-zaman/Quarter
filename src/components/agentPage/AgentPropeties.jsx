import React from 'react'


import leadingthree from '../../assets/image/leadingthree.png'
import Container from '../CommonComponents/Container'
import AgentsReusable from '../reusable/AgentsReusable'
const AgentPropeties = () => {
  return (
     <section className='  pb-[200px]'>
    <Container>

      <div className="pb-8">
              <h2 className='text-center  text-[45px] font-poppins_sans font-bold'>Property Agents</h2>
              <p className='   text-center pt-2 font-Nunito_sans font-normal text-[16px]'>Lorem ipsum dolor sit amet, consectetur adipisicing</p>
            </div>
        <div className="grid grid-cols-3 gap-12 justify-between">
        
            <AgentsReusable title='Tahmina Rummi' pera='Property Seller' img={leadingthree}/>
            <AgentsReusable title='Tahmina Rummi' pera='Property Seller' img={leadingthree}/>
            <AgentsReusable title='Tahmina Rummi' pera='Property Seller' img={leadingthree}/>
            <AgentsReusable title='Tahmina Rummi' pera='Property Seller' img={leadingthree}/>
            <AgentsReusable title='Tahmina Rummi' pera='Property Seller' img={leadingthree}/>
            <AgentsReusable title='Tahmina Rummi' pera='Property Seller' img={leadingthree}/>
           
        </div>
    </Container>
   </section>
  )
}

export default AgentPropeties