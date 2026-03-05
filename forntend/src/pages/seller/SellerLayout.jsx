import { NavLink, Outlet } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";

const SellerLayout = () => {
  const { setIsSeller, navigate, toast, axios } = useContext(AppContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    try {
      const { data } = await axios.get("/api/seller/logout");
      toast.success(data.message);
      setIsSeller(false);
      navigate("/");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  const sidebarLinks = [
    { name: "Add Product", path: "/seller/add-products", icon: assets.add_icon },
    { name: "Product List", path: "/seller/product-list", icon: assets.product_list_icon },
    { name: "Orders", path: "/seller/orders", icon: assets.order_icon },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-8 py-3 border-b bg-white">
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>

          <h1 className="text-xl md:text-2xl font-semibold text-orange-600">
            Grocery App
          </h1>
        </div>

        <div className="flex items-center gap-4 text-gray-600">
          <p className="hidden sm:block">Hi! Admin</p>
          <button
            onClick={handleLogout}
            className="border rounded-full text-sm px-4 py-1 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`
            fixed md:static top-0 left-0 z-50
            h-[calc(100vh-64px)]
            w-64 bg-white border-r
            transition-transform duration-300
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            md:translate-x-0
          `}
        >
          {/* Mobile Close */}
          <div className="md:hidden flex justify-end p-3">
            <button
              className="text-2xl"
              onClick={() => setSidebarOpen(false)}
            >
              ✕
            </button>
          </div>

          <nav className="flex flex-col pt-2">
            {sidebarLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 transition
                  ${
                    isActive
                      ? "bg-indigo-50 text-indigo-600 border-r-4 border-indigo-600"
                      : "hover:bg-gray-100 text-gray-600"
                  }`
                }
              >
                <img src={item.icon} alt="" className="w-6 h-6" />
                <span className="text-sm font-medium">{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Overlay for Mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default SellerLayout;
