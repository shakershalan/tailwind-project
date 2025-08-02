import React from 'react'
import avatar from "../../assets/images/avataaars.svg"
import Divider from '../Divider/Divider'
export default function Home() {
  return (
    <>
    <div className="text-center bg-[#1ABC9C] py-16">
        <img src={avatar} alt="avatar" className="w-70 mx-auto mb-6" />
        <h1 className="text-3xl font-bold mb-6 text-white uppercase">start Framework</h1>
        <Divider/>
        <p className='mb-6 text-white'>Graphic Artist - Web Designer - Illustrator</p>
    </div>
    
    </>
  )
}
