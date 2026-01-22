import React from 'react'
import ReactPlayer from "react-player"

const Video = () => {
  return (

    // <section className='py-10'> // <div className=""> // <picture> // <img src={videoimg} alt="" /> // </picture> // </div> // </section>
    <section className='py-10'>
      <div className="max-w-6xl mx-auto px-4">
        <ReactPlayer
          url="https://www.pexels.com/download/video/34916317"
          controls={true}
          width="100%"
          height="100%"
          className="aspect-video rounded-lg overflow-hidden"
        />
      </div>
    </section>
  )
}

export default Video
