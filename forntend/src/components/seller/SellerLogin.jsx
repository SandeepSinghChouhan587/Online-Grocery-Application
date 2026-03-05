import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { useEffect } from "react";

const SellerLogin = () => {
 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {setIsSeller , isSeller,navigate,axios,toast} = useContext(AppContext);
  

 const handleLogin = async (e)=> {
    e.preventDefault();
    try {
      const {data} = await axios.post('/api/seller/login',
    {  email,
      password,}
    );
    console.log(data.message);
   if(data.success){
    toast.success(data.message);
     setIsSeller(true);
     navigate('/seller');
   }
   if(!data.success){
   toast.error(data.message);
   }
    } catch (error) {
      toast.error("error",error)
    }
    
 }
 

  return ( !isSeller && (
    <div>
      <form onSubmit={handleLogin}>
        <div
          className={`w-[300px] h-[400px]
           absolute z-20 border p-5 flex flex-col gap-6 rounded-b-2xl shadow-2xl shadow-black bg-gradient-to-br from-pink-600 to-purple-600 mx-4 sm:mx-[34%] mt-40 justify-center items-center `}
        >
         
            <h2 className="text-gray-700 font-semibold text-2xl ">
              Seller Login
            </h2>

          <input
            className="w-full border border-amber-200 rounded-b-md p-2 placeholder-amber-100 bg-gradient-to-r from-purple-500 to-pink-700 text-amber-200  "
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="w-full border border-amber-200 rounded-b-md p-2 placeholder-amber-100 bg-gradient-to-r from-purple-500 to-pink-700 text-amber-200  "
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            className="w-full border border-amber-200 rounded-b-md p-2 placeholder-amber-100 bg-gradient-to-r from-pink-500 to-purple-700 text-amber-300 font-medium cursor-pointer"
            type="submit"
          >
          Login
          </button>
        </div>
      </form>
    </div>
  ));
};



export default SellerLogin ;
