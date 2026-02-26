import React from 'react'
import Video from '../Components/Home/Video'
import HomeTopText from '../Components/Home/HomeTopText'
import HomeBottomText from '../Components/Home/HomeBottomText'

const Home = () => {
  return (
    <div className='text-white'>
      <div className='h-screen w-screen fixed'>
        <Video />
      </div>
      <div className='h-screen w-screen relative flex flex-col justify-between overflow-hidden'>
        <HomeTopText />
        <HomeBottomText />
      </div>
    </div>
  )
}

export default Home