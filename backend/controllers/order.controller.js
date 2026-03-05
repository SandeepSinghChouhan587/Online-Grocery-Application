const Order = require("../models/order.model");
const Product = require("../models/product.model");

// Place order COD: /api/order/placeOrder
const placeOrderCOD = async (req, res) => {
  try {

    const userId = req.user;
    const { items, address, paymentType } = req.body;
 console.log("items:",items,"address:", address, "paymentmethod:", paymentType);
    if (items.length == 0 || !address) {
      return res
        .status(400)
        .json({ message: "items and address are required", success: false });
    }

    let amount = 0;

    // Calculate amount
    console.log(items);
    for (const item of items) {
      console.log(item.quantity);
      console.log(item.product);
      const products = await Product.findById(item.product);
      if (!products) {
        return res.status(404).json({
          message: `Product ${item.product} not found`,
          success: false,
        });
      }
      console.log("productPrice:",products.offerPrice,"quantity:",item.quantity);
      amount += products.offerPrice * item.quantity;
    }
      console.log("amount:",amount)
    // Add tax charge 2%
    const taxAmount = Math.floor((amount * 2) / 100);

    console.log("tax",taxAmount);
    amount += taxAmount;
  console.log("totalAmount:",amount);
    // Create order
    await Order.create({
      userId,
      items: items,
      taxAmount,
      amount,
      address,
      paymentType,
      isPaid: false,
    });

    res
      .status(201)
      .json({ message: "Order placed successfully", success: true });
  } catch (error) {
    console.error("Error placing order", error);
    res.status(500).json({ message: "server error", success: false });
  }
};

//order details for individual user : /api/order/user

const getUserOrders = async (req, res) => {
  try {
    const userId = req.user;
    const orders = await Order.find({
      userId,
    })
      .populate("items.product address")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
    console.log(orders);
  } catch (error) {
    console.error("Error", error);
    res.status(500).json({ message: "server error", success: false });
  }
};

//get all orders for admin : /api/order/seller
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate("userId", "name")
      .populate("items.product", "name")
      .populate("address")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


module.exports = { placeOrderCOD, getUserOrders, getAllOrders };
