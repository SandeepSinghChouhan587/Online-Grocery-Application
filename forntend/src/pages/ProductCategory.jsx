import React,{useContext, useEffect, useState} from 'react'
import { AppContext } from '../context/AppContext'
import ProductCard from '../components/ProductCard';


function ProductCategory()  {
    const {products,searchQuery,category} = useContext(AppContext);
    const [filteredProducts , setFilteredProducts]  = useState([]);
  

    useEffect(() => {
      if(searchQuery.length > 0) {
        console.log(category);
         setFilteredProducts(
            products.filter((product)=> product.name.toLowerCase().includes(searchQuery.toLowerCase()) && product.category.toLowerCase().includes(category.toLowerCase())  ) 
        );
      }else{
       setFilteredProducts(
            products.filter((product)=> product.category.toLowerCase().includes(category.toLowerCase())))
      }
    }, [products,searchQuery])
    

  return (
    <div className="mt-16">
        <p className="text-2xl font-medium md:text-3xl">{category}</p>
        <div className='grid grid-cols-2 gap-2 gap-y-6  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mt-6'>
            {
                filteredProducts.filter((products)=>products.inStock).map((product,index)=>{
                    return(
                       <ProductCard key={index} product={product}/>
                    )
                })
            }
        </div>
    </div>
  )
}

export default ProductCategory