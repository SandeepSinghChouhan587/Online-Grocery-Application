import { useContext, useState } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [login, setLogin] = useState(true);
  const { isSeller, navigate, User,toast, setUser, setShowUserLogin } =
    useContext(AppContext);
  axios.defaults.withCredentials = true;

//handle login/register form submission

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (login) {
      try {
        //login  
        const res = await axios.post("/api/user/login", {
          email,
          password,
        });
        toast.success(res.data.message);
        setUser(res.data.user);
        setShowUserLogin(false)
        localStorage.setItem("login", true);
      } catch (error) {
        toast.error(res.data.message);
      }
    } else {
      try {
        //register
        const res = await axios.post("/api/user/register", {
          name,
          email,
          password,
        });
        toast.success(res.data.message);
        setUser(true)
        setShowUserLogin(false)
        localStorage.setItem("login", true);
      } catch (error) {
       toast.error(res.data.message);
      }
    }
  };

  return (
    <div>
      <div
        className="w-full h-screen fixed z-10 left-0  top-0 bg-black opacity-40"
        onClick={() => {
          setShowUserLogin(false);
        }}
      ></div>
      <form onSubmit={handleSubmit}>
        <div
          className={`w-[300px] ${
            login ? "h-[400px]" : "h-[500px]"
          } absolute z-20 border p-5 flex flex-col gap-6 rounded-b-2xl shadow-2xl shadow-black bg-gradient-to-br from-pink-600 to-purple-600 mx-4 sm:mx-[34%] mt-20 justify-center items-center `}
        >
          {login ? (
            <h2 className="text-gray-700 font-semibold text-2xl ">
              User Login
            </h2>
          ) : (
            <>
              <h2 className="text-gray-700 font-bold text-2xl ">
                User Sign Up
              </h2>
              <input
                className="w-full border border-amber-200 rounded-b-md p-2 placeholder-amber-100 bg-gradient-to-r from-purple-500 to-pink-700 text-amber-200  "
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </>
          )}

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
            {login ? "Login" : "Register"}
          </button>
          <p className="text-white">
            {" "}
            {login ? "doesn't have an account ?" : "Already have an account ?"}
          </p>
          <button
            onClick={() => {
              setLogin(!login);
            }}
            className="text-white underline cursor-pointer"
          >
            {login ? "Register" : "Login"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
