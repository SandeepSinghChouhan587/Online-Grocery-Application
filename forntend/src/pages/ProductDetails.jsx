import React, { useContext,useEffect,useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { assets } from '../assets/assets';


function ProductDetails(){
    
const {products,navigate ,addToCart,cartItems,removeFromCart} = useContext(AppContext);  
const {id} = useParams();  
const [thumbnail, setThumbnail] = useState(null);
const product = products.find((product)=>product._id === id);
const [add, setAdd] = useState(false);
const [count, setCount] = useState(1);

useEffect(() => {
  setThumbnail(product?.image[0] ? product.image[0] : null);
}, [product]);


    return product && (
        <div className="max-w-6xl w-full px-6 mt-16">
            <p>
                <Link to={'/'}
                >Home</Link> /
                <Link to={'/Products'}
                > Products</Link> /
                <Link to={'/Products/:category'}
                > {product.category}</Link> /
                <Link to={'/Products/category/:id'}
                 className="text-indigo-500"> {product.name}</Link>
            </p>

            <div className="flex flex-col md:flex-row gap-16 mt-4">
                <div className="flex gap-3">
                    <div className="flex flex-col gap-3">
                        { product.image.map((image, index) => (
                            <div key={index} onClick={() => setThumbnail(image)} className="border max-w-24 border-gray-500/30 rounded overflow-hidden cursor-pointer" >
                                <img src={image} alt={`Thumbnail ${index + 1}`} />
                            </div>
                        ))}
                    </div>

                    <div className="border border-gray-500/30 max-w-100 rounded overflow-hidden">
                        {<img src={thumbnail} alt="Selected product" className="w-full h-full object-cover" /> }
                    </div>
                </div>
                <div className="text-sm w-full md:w-1/2">
                    <h1 className="text-3xl font-medium">{product.name}</h1>
                    <div className="mt-6">
                        <p className="text-gray-500/70 line-through">MRP: ${product.price}</p>
                        <p className="text-2xl font-medium">MRP: ${product.offerPrice}</p>
                        <span className="text-gray-500/70">(inclusive of all taxes)</span>
                    </div>

                    <p className="text-base font-medium mt-6">About Product</p>
                    <ul className="list-disc ml-4 text-gray-500/70">
  {Array.isArray(product.description) ? (
    product.description.map((desc, index) => (
      <li key={index}>{desc}</li>
    ))
  ) : (
    <li>{product.description}</li>
  )}
</ul>

                    <div className="flex items-center mt-10 gap-4 text-base">
                         
                        <button 
                                    className={`w-full py-3.5 cursor-pointer font-medium   hover:bg-indigo-600/30 bg-indigo-500/20 border border-indigo-500 text-indigo-600 transition`}
                                    onClick={() => {
                                        addToCart(product._id)
                                      }}
                                  >
                                   Add To Cart
                                  </button>
                        <button
                        onClick={()=>{
                          addToCart(product._id)
                           navigate('/cart')
                        }}
                        className="w-full py-3.5 cursor-pointer font-medium bg-indigo-500 text-white hover:bg-indigo-600 transition" >
                            Buy now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default ProductDetails