import React from 'react'
import Hero from '../components/Hero'
import Category from '../components/Category'
import BestSeller from '../components/BestSeller'
import Subscribe from '../components/Subscribe'
import AddAddress from './AddAddress'

function Home() {
  return (
  

   <div className='mt-10'>
     <Hero/>
     <Category/>
     <BestSeller/>
     <Subscribe/>
     </div>
      

  )
}

export default Home