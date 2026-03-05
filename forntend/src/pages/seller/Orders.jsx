import React, { useState, useEffect, useContext } from "react";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

function Orders() {
  const { axios } = useContext(AppContext);
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.post("/api/order/seller");
      if (res.data.success) {
        setOrders(res.data.orders);
      }
    } catch (error) {
      console.log("error:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="p-4 md:p-10 space-y-6">
      <h2 className="text-xl font-semibold">Orders List</h2>

      {orders.length === 0 && (
        <p className="text-gray-500 text-sm">No orders found.</p>
      )}

      {orders.map((order) => (
        <div
          key={order._id}
          className="w-full max-w-6xl mx-auto border border-gray-300 rounded-lg p-4 md:p-6 bg-white space-y-4"
        >
          {/* ===== HEADER ===== */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 border-b pb-3">
            <div className="text-sm space-y-1">
              <p>
                <span className="font-medium">Order ID:</span>{" "}
                <span className="text-gray-700">{order._id}</span>
              </p>

             <p>
  <span className="font-medium">Customer:</span>{" "}
  {order.userId?.name || "N/A"}
</p>

              <p className="text-gray-600">
                <span className="font-medium">Phone:</span>{" "}
                {order.address.phone}
              </p>
            </div>

            <div className="text-sm text-gray-600">
              {new Date(order.createdAt).toLocaleDateString()}
            </div>
          </div>

          {/* ===== BODY ===== */}
          <div className="grid grid-cols-1 md:grid-cols-[2.5fr_2fr_1fr_1.2fr] gap-6">

            {/* ITEMS */}
            <div className="flex gap-3 min-w-0">
              <img
                src={assets.box_icon}
                alt="box"
                className="w-10 h-10 opacity-60 flex-shrink-0"
              />

              <div className="flex flex-col gap-2">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-[3fr_1fr] gap-2 text-sm border-b pb-1 last:border-b-0"
                  >
                    <p className="break-words">
                      {item.product?.name || "Product"}
                    </p>
                    <p className="text-center font-medium">
                      × {item.quantity}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ADDRESS */}
            <div className="text-sm">
              <p className="font-medium mb-1">
                {order.address.firstName} {order.address.lastName}
              </p>
              <p className="break-words leading-relaxed text-gray-700">
                {order.address.street}, {order.address.city},{" "}
                {order.address.state}, {order.address.zipcode},{" "}
                {order.address.country}
              </p>
            </div>

            {/* AMOUNT */}
            <div className="flex justify-start md:justify-center md:items-center">
              <p className="font-semibold text-base">₹{order.amount}</p>
            </div>

            {/* META */}
            <div className="flex flex-col gap-1 text-sm">
              <p>
                <span className="font-medium">Method:</span>{" "}
                {order.paymentType}
              </p>

              <p>
                <span className="font-medium">Payment:</span>{" "}
                <span
                  className={
                    order.isPaid ? "text-green-600" : "text-orange-500"
                  }
                >
                  {order.isPaid ? "Paid" : "Pending"}
                </span>
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Orders;
