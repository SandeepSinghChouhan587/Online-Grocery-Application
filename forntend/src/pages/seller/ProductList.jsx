import React, { useEffect, useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";

function ProductList() {
  const { axios, toast } = useContext(AppContext);
  const [products, setProducts] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  const fetchProducts = async () => {
    try {
      const data = await axios.get("/api/product/list");
      if (data.data.success) {
        setProducts(data.data.products);
      } else {
        console.log(data.data.message);
      }
    } catch (error) {
      toast.error("Failed to fetch products");
    }
  };

  const toggleStock = async (productId, currentStatus) => {
    try {
      setLoadingId(productId);
      const res = await axios.post(`/api/product/stock/`, {
        id: productId,
        inStock: !currentStatus,
      });

      if (res.data.success) {
        fetchProducts();
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingId(null);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="flex-1 min-h-screen bg-gray-50 py-6 md:py-10">
      <div className="w-full max-w-6xl mx-auto px-4 md:px-10">
        <h2 className="pb-6 text-xl font-semibold text-gray-800">All Products</h2>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          {/* Responsive Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-100 text-gray-600 text-xs uppercase font-bold">
                <tr>
                  <th className="px-4 md:px-6 py-4">Product Details</th>
                  <th className="px-4 py-4 hidden sm:table-cell">Category</th>
                  <th className="px-4 py-4 text-right sm:text-left">Price</th>
                  <th className="px-4 py-4 text-center">Stock</th>
                </tr>
              </thead>

              <tbody className="text-sm divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                    {/* Image and Name */}
                    <td className="px-4 md:px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image?.[0]}
                          alt={product.name}
                          className="w-12 h-12 md:w-14 md:h-14 object-cover rounded-lg border border-gray-200 flex-shrink-0"
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="font-medium text-gray-900 truncate max-w-[120px] md:max-w-xs">
                            {product.name}
                          </span>
                          {/* Visible only on Mobile: Category and Price */}
                          <span className="text-xs text-gray-500 sm:hidden">
                            {product.category}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Category - Hidden on small mobile */}
                    <td className="px-4 py-4 hidden sm:table-cell text-gray-600">
                      {product.category}
                    </td>

                    {/* Price - Adjusted for mobile */}
                    <td className="px-4 py-4 text-gray-900 font-medium text-right sm:text-left">
                      ₹{product.offerPrice}
                    </td>

                    {/* Stock Toggle */}
                    <td className="px-4 py-4 text-center">
                      <div className="flex justify-center">
                        <label className="relative inline-flex items-center cursor-pointer scale-90 md:scale-100">
                          <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={product.inStock}
                            disabled={loadingId === product._id}
                            onChange={() => toggleStock(product._id, product.inStock)}
                          />
                          <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                        </label>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {products.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No products found in your inventory.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductList;
