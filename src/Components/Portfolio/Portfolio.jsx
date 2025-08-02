import React from 'react'
import img1 from "../../assets/images/poert1.png"
import img2 from "../../assets/images/port2.png"
import img3 from "../../assets/images/port3.png"
import DarkDivider from './../Divider/DarkDivider';

export default function Portfolio() {
  return (
    <>
     <div className='text-center'>
      <h1 className="text-4xl font-bold  uppercase py-6 text-[#2C3E50]">portfolio component</h1>
      <DarkDivider/>
      <div className="container p-10">
        <div className="grid grid-cols-1 md:grid-cols-3  gap-3">
          <div className="bg-white p-4  relative group ">
            <img src={img1} alt="img1" className="w-full rounded-lg  " />
            <div className='bg-[#29b198a3] flex justify-center items-center text-white text-8xl absolute top-4 bottom-4 left-4 right-4 rounded-lg opacity-0 group-hover:opacity-100 transition duration-700 all'>
              <i class="fa-solid fa-plus"></i>
            </div>
          </div>
          <div className="bg-white p-4  relative group ">
            <img src={img2} alt="img1" className="w-full rounded-lg  " />
            <div className='bg-[#29b198a3] flex justify-center items-center text-white text-8xl absolute top-4 bottom-4 left-4 right-4 rounded-lg opacity-0 group-hover:opacity-100 transition duration-700 all'>
              <i class="fa-solid fa-plus"></i>
            </div>
          </div>

          <div className="bg-white p-4  relative group ">
            <img src={img3} alt="img1" className="w-full rounded-lg  " />
            <div className='bg-[#29b198a3] flex justify-center items-center text-white text-8xl absolute top-4 bottom-4 left-4 right-4 rounded-lg opacity-0 group-hover:opacity-100 transition duration-700 all'>
              <i class="fa-solid fa-plus"></i>
            </div>
          </div>

          <div className="bg-white p-4  relative group ">
            <img src={img1} alt="img1" className="w-full rounded-lg  " />
            <div className='bg-[#29b198a3] flex justify-center items-center text-white text-8xl absolute top-4 bottom-4 left-4 right-4 rounded-lg opacity-0 group-hover:opacity-100 transition duration-700 all'>
              <i class="fa-solid fa-plus"></i>
            </div>
          </div>

          <div className="bg-white p-4  relative group ">
            <img src={img2} alt="img1" className="w-full rounded-lg  " />
            <div className='bg-[#29b198a3] flex justify-center items-center text-white text-8xl absolute top-4 bottom-4 left-4 right-4 rounded-lg opacity-0 group-hover:opacity-100 transition duration-700 all'>
              <i class="fa-solid fa-plus"></i>
            </div>
          </div>
          <div className="bg-white p-4  relative group ">
            <img src={img3} alt="img1" className="w-full rounded-lg  " />
            <div className='bg-[#29b198a3] flex justify-center items-center text-white text-8xl absolute top-4 bottom-4 left-4 right-4 rounded-lg opacity-0 group-hover:opacity-100 transition duration-700 all'>
              <i class="fa-solid fa-plus"></i>
            </div>
          </div>




          




          
        </div>
      </div>

     </div>


     


    </>
  )
}
