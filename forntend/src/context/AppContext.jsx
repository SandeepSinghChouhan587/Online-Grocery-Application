import { useNavigate } from 'react-router-dom';
import toast from "react-hot-toast"
import { createContext, useState,useEffect } from 'react';
import { dummyProducts } from '../assets/assets';
import axios from 'axios';
axios.defaults.withCredentials = true
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL


export const AppContext = createContext();

const AppContextProvider = ({children})=>{
    const navigate = useNavigate();
    const [user,setUser] = useState(null);
    const [isSeller,setIsSeller] = useState(false);
    const [showUserLogin,setShowUserLogin] = useState(false)
    const [products , setProducts] = useState([]);
    const [cartItems , setCartItems] = useState({});
    const [orders , setOrders] = useState([]);
    const [searchQuery,setSearchQuery] = useState([]);
    const [category,setCategory] = useState(null);

    //fetch all product data
    const fetchProducts = async () =>{
    const data = await  axios.get("/api/product/user/list");
    try {
        if(data.data.success){
            console.log("yes data aaya");
            setProducts(data.data.products);
        }else{
            toast.error(data.data.message);
        }
    } catch (error) {
        toast.error(data.data.message);
    }
    };

    //add product to cart
    const addToCart = (itemId)=>{
        let cartData = structuredClone(cartItems);
        if(cartData[itemId]){
            cartData[itemId] += 1;
        }else{
            cartData[itemId]= 1;
        }
        setCartItems(cartData);
        console.log("cartItem:", cartItems);
        toast.success("Added to cart");
    };

    //updqate cart data

    const updateCartItem = (itemId,quantity)=>{
        let cartData = structuredClone(cartItems);
        cartData[itemId] = quantity;
        setCartItems(cartData)
        toast.success("cart updated");
    };

    //total cart items

    const cartCount=()=>{
        let totalCount = 0;
        for (const item in cartItems) {
            totalCount += cartItems[item]
        }
        return totalCount;  
       }
    
    //total cart itemsAmount

    const totalCartAmount = ()=>{
        let totalAmount = 0;
        for (const item in cartItems) {
           let itemInfo = products.find((product)=>product._id === item);
           if(cartItems[item] > 0){
            totalAmount += cartItems[item] *  itemInfo.offerPrice;
           
           }
        }
        return Math.floor(totalAmount * 1000) / 1000;
    };

    //remove items from cart

    const removeFromCart = (itemId) =>{
        let cartData = structuredClone(cartItems);
        if (cartData[itemId]) {
            cartData[itemId] -= 1;
            if (cartData[itemId] === 0) {
                delete cartData[itemId];
            }
            toast.success("removed from cart");
            setCartItems(cartData)
        }
    }

    useEffect(() => {
      fetchProducts();
    }, []);
    

    const values={
        user,
        isSeller,
        showUserLogin,
        navigate,
        setUser,
        setIsSeller,
        setShowUserLogin,
        products,
        cartItems,
        addToCart,
        updateCartItem,
        cartCount,
        totalCartAmount,
        removeFromCart,
        searchQuery,
        setSearchQuery,
        category,
        setCategory,
        axios,
        toast,
        orders,
        setOrders,

    }
    return <AppContext.Provider value={values}>{children}</AppContext.Provider>;
}; 


export default AppContextProvider