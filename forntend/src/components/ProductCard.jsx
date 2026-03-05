import React, { useState,useContext } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

function ProductCard({ product }) {
  const [add, setAdd] = useState(false);
  const [count, setCount] = useState(1);
  const {navigate,cartItems,addToCart,removeFromCart} = useContext(AppContext)
  const handleClick = () => {

    navigate(`/products/category/${product._id}`)
  }
  return (
    product && (
      <div className="border border-gray-500/20 rounded-md md:px-4 sm:min-w-56 sm:max-w-56 w-full py-2 px-3 bg-white ">
        <div className="grooup cursor-pointer flex items-center justify-center px-2" >
          <img
            onClick={handleClick}
            src={`${product.image[0]}`}
            alt=""
            className=" group-hover:scale105 transition max-w-26 md:max-w-36"
          />
        </div>
        <div>
          <p className="text-gray-500/60 text-sm">{product.category}</p>
          <p className="text-gray-700 font-medium text-lg truncate w-full">
            {product.name}
          </p>
        </div>
        <div className="flex items-center gap-0.5">
          {Array(5)
            .fill("")
            .map((_, i) => (
              <img
                key={i}
                src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                alt="rating"
                className="w-3 md:3.5"
              />
            ))}
          <p>(4)</p>
        </div>
        <div className="flex items-end justify-between mt-3">
          <p className="md:text-xl text-base font-medium text-indigo-500">
            ₹{product.offerPrice}{" "}
            <span className="text-gray-500/60 md:textsm text-xs line-through ">
              {product.price}
            </span>
          </p>
          <button
            className={`bg-indigo-500/20 border border-indigo-500 w-20 ${add ? "p-1" : "p-2 gap-2"} rounded-md flex justify-center text-indigo-600 cursor-pointer`}
            onClick={() => {
              if(!cartItems[product._id]){
                addToCart(product._id)
                setAdd(true);
                addToCart;
              }
              
            }}
          >
            {add ? (
              <>
                <div
                  onClick={() => {
                    removeFromCart(product._id);
                    if (count > 1) {
                      setCount(count - 1);
                    }else{
                      setAdd(false)
                    }
                  }}
                  className="cursor-pointer  w-full "
                >
                  -
                </div>

                {count}
               
                 <div
                  onClick={() => {
                    addToCart(product._id)
                    setCount(count + 1);
                  }}
                  className="cursor-pointer  w-full"
                >
                  +
                </div>
              </>
            ) : (
              <>
                <img className="" src={assets.cart_icon} alt="" />
                <p className="font-semibold text-xs cursor-pointer "> Add</p>{" "}
              </>
            )}
          </button>
        </div>
      </div>
    )
  );
}

export default ProductCard;
