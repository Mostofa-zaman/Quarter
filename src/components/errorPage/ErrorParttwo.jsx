import React from 'react'
import Container from '../CommonComponents/Container'
import error from '../../assets/image/errorimg.png'
const ErrorParttwo = () => {
  return (
    <section  className="pb-20 bg-gray-300">
        <Container>
            <div >
                <img src={error} alt="" />
            </div>
        </Container>
    </section>
  )
}

export default ErrorParttwo