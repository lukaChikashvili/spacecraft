import React from 'react'
import Hexagon from './Hexagon'

const Modal = () => {
  return (
    <div className='absolute w-[80%] h-[90%] -mt-48   top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2o'>
      <Hexagon label='Home' className='ml-[460px] mt-[140px]' />
      <Hexagon label='About me' className='ml-[270px] -mt-[90px]' />
      <Hexagon label='Skills' className='ml-[270px] -mt-[690px]' />
      <Hexagon label='Projects' className='ml-[650px] -mt-[290px]' />
      <Hexagon label='Contact me' className='ml-[650px] mt-[115px]' />
    </div>
  )
}

export default Modal
