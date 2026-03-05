import React, { useContext, useState, useEffect, useRef } from "react"; // Added useEffect and useRef
import { AppContext } from "../context/AppContext";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets.js";


const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null); // Reference for the mobile menu container

  const {
    user,
    axios,
    setUser,
    toast,
    navigate,
    setShowUserLogin,
    cartCount,
    setSearchQuery,
    searchQuery
  } = useContext(AppContext);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // If the menu is open and the click target is not inside the menu, close it
      if (open && menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    // Bind the event listener to the document
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      // Clean up the listener on unmount
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const handleLogout = async () => {
  try {
   
    const res = await axios.get("/api/user/logout");
 
    toast.success(res.data.message || "Logged out");
  } catch (error) {
  
    console.error("Logout request failed:", error);
  } finally {

    localStorage.clear();
    setUser(null);
    setOpen(false); 
    navigate("/");  
  }
};

  const handleClickSearch = () => {
    if (window.location.pathname === "/") {
      navigate("/products");
    }
  };

  return (
   <nav className="flex items-center justify-between py-4 border-b border-gray-300 bg-white relative px-4 sm:px-0">
      
      {/* Logo */}
      <Link to="/">
        <img src={assets.logo} alt="Logo" className="w-28 sm:w-32" />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <Link to="/" className="hover:text-gray-500">Home</Link>
        <Link to="/products" className="hover:text-gray-500">All Products</Link>

        {/* Desktop Search */}
        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input
            className="py-1.5 w-full bg-transparent outline-none"
            type="text"
            placeholder="Search products"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              handleClickSearch();
            }}
          />
        </div>

        {/* Desktop Cart */}
        <div className="relative cursor-pointer" onClick={() => navigate("/cart")}>
          <img src={assets.cart_icon} alt="" className="w-6 h-6" />
          {cartCount() > 0 && (
            <span className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full flex items-center justify-center">
              {cartCount()}
            </span>
          )}
        </div>

        {/* USER SECTION */}
        {user ? (
          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-full hover:bg-gray-100 max-w-[150px]">
              <span className="text-sm font-medium truncate">{user.name}</span>
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <ul className="hidden group-hover:block absolute right-0 mt-0 w-28 bg-white border rounded-md shadow-lg text-sm z-40">
              <li className="px-3 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => navigate("/my-orders")}>My Orders</li>
              <hr />
              <li className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-red-500" onClick={handleLogout}>Logout</li>
            </ul>
          </div>
        ) : (
          <button className="px-8 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full" onClick={() => setShowUserLogin(true)}>
            Login
          </button>
        )}
      </div>

      {/* Mobile Right Section */}
      <div className="flex items-center gap-4 sm:hidden">
        {/* Mobile Cart Icon */}
        <div className="relative cursor-pointer" onClick={() => navigate("/cart")}>
          <img src={assets.cart_icon} alt="" className="w-6 h-6" />
          {cartCount() > 0 && (
            <span className="absolute -top-2 -right-3 text-[10px] text-white bg-indigo-500 w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount()}
            </span>
          )}
        </div>

        {/* Menu Toggle Button */}
        <button onClick={() => setOpen(!open)}>
          <svg width="21" height="15" viewBox="0 0 21 15" fill="none">
            <rect width="21" height="1.5" rx=".75" fill="#426287" />
            <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
            <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div 
          ref={menuRef} // Attach ref here to detect clicks within this box
          className="absolute top-[60px] left-0 w-full bg-white shadow-md py-4 px-5 text-sm sm:hidden z-40 border-t border-gray-100 min-h-[150px]"
        >
          {/* Mobile Search Bar */}
          <div className="flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-md mb-4 bg-gray-50">
            <input
              className="py-2 w-full bg-transparent outline-none"
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              autoFocus
              onChange={(e) => {
                setSearchQuery(e.target.value);
                handleClickSearch();
              }}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="text-gray-400 font-bold px-2">✕</button>
            )}
          </div>

          {!searchQuery ? (
            <>
              <Link to="/" onClick={() => setOpen(false)} className="block py-2 border-b border-gray-50">Home</Link>
              <Link to="/products" onClick={() => setOpen(false)} className="block py-2 border-b border-gray-50">All Products</Link>
              <Link to="/cart" onClick={() => setOpen(false)} className="block py-2 border-b border-gray-50">Cart ({cartCount()})</Link>
                          {user ? (
                <div className="mt-3">
                  <p className="font-bold text-indigo-600 mb-2">Hello, {user.name}</p>
                  <button
                    className="block w-full text-left py-2"
                    onClick={() => { navigate("/my-orders"); setOpen(false); }}
                  >
                    My Orders
                  </button>
                  <button
                    className="block w-full text-left py-2 text-red-500"
                    onClick={() => { handleLogout(); setOpen(false); }}
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  className="mt-4 w-full py-2 bg-indigo-500 text-white rounded-md"
                  onClick={() => { setShowUserLogin(true); setOpen(false); }}
                >
                  Login
                </button>
              )}

            </>
          ) : (
            <div className="text-center py-4 text-gray-500 italic">
              Showing results for "{searchQuery}"...
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
