import React from 'react'
import videoimg from '../../assets/image/videoimg.png'
import ReactPlayer from "react-player";

const Video = () => {
  return (
    // <section className='py-10'>
    //     <div className="">
    //         <picture>
    //             <img src={videoimg} alt="" />
    //         </picture>
    //     </div>
    // </section>
    
         <ReactPlayer
      url="https://www.pexels.com/download/video/34916317"
      controls={true}
      width="100%"
      height="400px"
    />
 
  )
}

export default Video