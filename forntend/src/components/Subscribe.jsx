import React, { useState } from 'react'

function Subscribe() {
    const [email,setEmail] = useState("");
   const  handleSubmit = ()=>{
    preventDefault();
    console.log("submited")
    setEmail("")
   }
  return (
    <div className=' flex flex-col md:gap-4 items-center justify-center mt-20 md:mt-40 '>
        <h1 className='text-xl md:text-4xl font-semibold'>Never Miss a Deal!</h1>
        <p className='text-gray-500/70 text-[12px] md:text-xl'>Subscribe to get latest offers, new arrivals, and exclusive discounts</p>
        <form action="" onSubmit={handleSubmit} className='m-5'>
            <div className='flex items-center'>
                <input
            className='p-2  md:py-3 lg:w-xl border border-gray-500/20 min-w-32 rounded-l-md placeholder:text-sm focus:outline-none'
            type="email" value={email} placeholder='Enter your email id' onChange={(e)=>{setEmail(e.target.value)}} />
            <button className='bg-indigo-600 lg:w-32 min-w-12 text-sm p-[11px] md:p-[15px] text-white rounded-r-md' type='submit'>Subscribe</button>
            </div>
        </form>
    </div>
  )
}

export default Subscribe