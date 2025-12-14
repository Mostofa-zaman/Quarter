import React from 'react'
import Container from '../CommonComponents/Container'
import BlogReusable from '../reusable/BlogReusable'
import leadingthree from '../../assets/image/leadingthree.png'
const Blogs = () => {
    return (
        <section className='py-10'>
            <Container>
                <div className="">
                    <div className=" text-center">
                        <h1 className='font-poppins_sans font-bold text-[45px]'>Read From Blogs</h1>
                        <p className='font-Nunito_sans  font-normal text-[16px]'>Lorem ipsum dolor sit amet, consectetur adipisicing</p>
                    </div>
                    <div className="grid grid-cols-3 gap-10 pb-30">
                        <BlogReusable title='Get Best Advertiser In Your Side Pocket' pera='Side Pocket' img={leadingthree} />
                        <BlogReusable title='Realtors, you know you can’t be good at your ' pera='Side Pocket' img={leadingthree} />
                        <BlogReusable title='more value to your clients Happy reading!' pera='Side Pocket' img={leadingthree} />
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default Blogs