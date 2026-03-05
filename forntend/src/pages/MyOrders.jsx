import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { dummyOrders } from "../assets/assets";

const MyOrders = () => {
  const {axios} = useContext(AppContext);
  const [myOrders,setMyOrders] = useState([]);

 const fetchOrders = async () =>{
  try {
    const data = await axios.post("/api/order/user");
    console.log(data.data)
    if(data.data.success){
  setMyOrders(data.data.orders); 
  console.log(data.data.message);
  
    }else{
      console.log(data.data.message);
    }
  } catch (error) {
    console.log("error:",error)
  }
 }
 useEffect(() => {
  fetchOrders(); 
 }, []);
 

  return (
    <div className="p-4 md:p-8">
      <h2 className="text-2xl font-semibold mb-6">
        {myOrders.length > 0 ? "My Orders" : "No Orders Yet"}
      </h2>

      <div className="space-y-10">
        {myOrders.map((order, orderIndex) => (
          <div
            key={order._id || orderIndex}
            className="border rounded-lg p-4 shadow-sm"
          >
            {/* Order Header */}
            <p className="text-sm text-gray-600 mb-4">
              Order ID: {order._id}
            </p>

            {/* Products Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b bg-gray-50 text-gray-700">
                    <th className="py-2 px-2 text-left">Sr. No.</th>
                    <th className="py-2 px-2 text-left">Product</th>
                    <th className="py-2 px-2 text-right">Original Price</th>
                    <th className="py-2 px-2 text-right">Offer Price</th>
                  </tr>
                </thead>

                <tbody>
                  {order.items.map((item, index) => (
                    <tr
                      key={item._id}
                      className="border-b last:border-none"
                    >
                      {/* Serial Number */}
                      <td className="py-3 px-2">
                        {index + 1}
                      </td>

                      {/* Product */}
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              item.product?.image?.[0] ||
                              "/placeholder.png"
                            }
                            alt={item.product?.name}
                            className="w-12 h-12 object-cover rounded"
                          />
                          <span className="font-medium">
                            {item.product?.name}
                          </span>
                        </div>
                      </td>

                      {/* Original Price */}
                      <td className="py-3 px-2 text-right text-gray-500 line-through">
                        ₹{item.product?.price}
                      </td>

                      {/* Offer Price */}
                      <td className="py-3 px-2 text-right text-green-600 font-medium">
                        ₹{item.product?.offerPrice ?? item.product?.price}
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Order Summary */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              {/* Left */}
              <div className="space-y-2">
                <p>
                  <span className="font-medium">Total Quantity:</span>{" "}
                  {order.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  )}
                </p>

                <p>
                  <span className="font-medium">Status:</span>{" "}
                  <span
                    className={
                      order.status === "Delivered"
                        ? "text-green-600"
                        : order.status === "Order Placed"
                        ? "text-yellow-600"
                        : "text-red-600"
                    }
                  >
                    {order.status}
                  </span>
                </p>

                <p>
                  <span className="font-medium">Date:</span>{" "}
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>

                <p>
                  <span className="font-medium">Payment Method:</span>{" "}
                  {order.paymentType === "COD"
                    ? "Cash on Delivery"
                    : "Online Payment"}
                </p>
              </div>

              {/* Right */}
              <div className="space-y-2 text-right">
                <p>
                  <span className="font-medium">Tax:</span>{" "}
                  ₹{order.taxAmount || 0}
                </p>

                <p className="text-base font-semibold">
                  Total Price: ₹{order.amount}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};





export default MyOrders;
