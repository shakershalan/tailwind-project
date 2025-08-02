import React from 'react'
import Divider from '../Divider/Divider'

export default function About() {
  return (
    <>
     <div className="text-center bg-[#1ABC9C] py-50">
      <h1 className="text-4xl font-bold mb-6 uppercase text-white">About Component</h1>
      <Divider/>
      <div className="container mx-auto px-4">
        <div className="md:flex justify-center">
          <div className="md:w-1/2 mb-6 text-white">
            <p className="text-start w-11/12 mx-auto  ">
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML,
             CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
             </p>
          </div>
          <div className="md:w-1/2 mb-6 text-white">
            <p className="text-start w-11/12 mx-auto  ">
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML,
             CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
             </p>
          </div>

        </div>

      </div>
     </div>

    
    </>
  )
}
