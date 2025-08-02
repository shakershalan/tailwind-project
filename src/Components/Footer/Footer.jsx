import React from 'react'

export default function Footer() {
  return (
    <>
    <div className="bg-[#2C3E50] ">
        <div className="container mx-auto text-white text-center  py-16">
            <div className="md:flex ">
                <div className="md:w-1/3">
                    <div className="d-flex flex-column justify-content-center align-items-center ">
                      <h3 className='pb-2 text-2xl'>LOCATION</h3>
                      <p className='pb-2'>2215 John Daniel Drive</p>
                      <p className='pb-2'>Clark, MO 65243</p>
                    </div>
                    
                </div>
                <div className="md:w-1/3">
                    <div className="flex flex-col justify-center align-center pb-2">
                      <h3 className='pb-2 text-2xl'>AROUND THE WEB</h3>
                      <ul className='flex ms-50 '>
                        <li><i className="fa-brands fa-facebook"></i></li>
                        <li><i className="fa-brands fa-twitter"></i></li>
                        <li><i className="fa-brands fa-linkedin-in"></i></li>
                        <li><i className="fa-solid fa-globe"></i></li>
                      </ul>
                      
                    </div>
                </div>
                <div className="cmd:w-1/3">
                    <h3 className='pb-2 text-2xl'>ABOUT FREELANCER</h3>
                    <p className='pb-2 w-100'>Freelance is a free to use, licensed Bootstrap theme created by Route</p>

                </div>
            </div>


        </div>
        <div className="w-full text-center bg-[#1A252F]">
            <p className="py-9 text-white">Copyright © Your Website 2021</p>
        </div>

    </div>

    </>
  )
}
