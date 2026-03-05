import React,{useContext} from 'react'
import { AppContext } from '../context/AppContext'
import ProductCard from './ProductCard';

function BestSeller() {
    const {products} = useContext(AppContext);
  return (
    <div className="mt-16">
        <p className="text-2xl font-medium md:text-3xl">Best Seller</p>
        <div className='grid grid-cols-2 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mt-6'>
            {
                products.filter((products)=>products.inStock).slice(0,5).map((product,index)=>{
                    return(
                       <ProductCard key={index} product={product}/>
                    )
                })
            }
        </div>
    </div>
  )
}

export default BestSeller