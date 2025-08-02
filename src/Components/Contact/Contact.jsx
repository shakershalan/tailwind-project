import React from 'react'
import DarkDivider from '../Divider/DarkDivider'

export default function Contact() {
  return (
    <>
    <div className='py-8'>
      <h1 class="font-bold text-center mb-8 uppercase text-4xl text-[#2C3E50] ">contact section</h1>
      <DarkDivider/>

<form class="max-w-md mx-auto py-10">

  <div class="relative z-0 w-full mb-5 group my-10">
        <input type="text" name="floating_first_name" id="floating_first_name" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-1  rounded-md border-gray-300 appearance-none dark:text-black dark:border-gray-300 dark:focus:border-[#1ABC9C] focus:outline-none focus:ring-0 focus:border-[#1ABC9C] peer" placeholder=" " required />
        <label for="floating_first_name" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-[#1ABC9C] peer-focus:dark:text-[#1ABC9C] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">useName</label>
    </div>
  <div class="relative z-0 w-full mb-5 group my-10">
        <input type="text" name="floating_age" id="floating_age" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-1  rounded-md border-gray-300 appearance-none dark:text-black dark:border-gray-300 dark:focus:border-[#1ABC9C] focus:outline-none focus:ring-0 focus:border-[#1ABC9C] peer" placeholder=" " required />
        <label for="floating_age" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-[#1ABC9C] peer-focus:dark:text-[#1ABC9C] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">usrAge</label>
    </div>
    
  <div class="relative z-0 w-full mb-5 group my-10">
      <input type="email" name="floating_email" id="floating_email" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-1  rounded-md border-gray-300 appearance-none dark:text-black dark:border-gray-300 dark:focus:border-[#1ABC9C] focus:outline-none focus:ring-0 focus:border-[#1ABC9C] peer" placeholder=" " required />
      <label for="floating_email" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-[#1ABC9C] peer-focus:dark:text-[#1ABC9C] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">usrEmail</label>
  </div>
  <div class="relative z-0 w-full mb-5 group my-10">
      <input type="password" name="floating_password" id="floating_password" class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-1  rounded-md border-gray-300 appearance-none dark:text-black dark:border-gray-300 dark:focus:border-[#1ABC9C] focus:outline-none focus:ring-0 focus:border-[#1ABC9C] peer" placeholder=" " required />
      <label for="floating_password" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-[#1ABC9C] peer-focus:dark:text-[#1ABC9C] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">usrPassword</label>
  </div>
  
  
    
    
  
  <button type="submit" class="text-white bg-[#1ABC9C] hover:bg-[#5faa9b] focus:ring-4 focus:outline-none focus:ring-[#1ABC9C] font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg- dark:hover:bg-{#1ABC9C} dark:focus:ring-[#1ABC9C]">Send Massage</button>
</form>

    </div>


    
    </>
  )
}
