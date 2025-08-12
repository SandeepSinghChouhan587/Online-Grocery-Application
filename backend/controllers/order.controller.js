const Order = require("../models/order.model");
const Product = require("../models/product.model");

// Place order COD: /api/order/cod
const placeOrderCOD = async (req, res) => {
  try {
    const userId = req.user;
    const { items, address } = req.body;

    if (!items || !address) {
      return res
        .status(400)
        .json({ message: "items and address are required", success: false });
    }

    let amount = 0;

    // Calculate amount
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({
          message: `Product ${item.product} not found`,
          success: false,
        });
      }
      amount += product.offerPrice * item.quantity;
    }

    // Add tax charge 2%
    amount += Math.floor((amount * 2) / 100);

    // Create order
    await Order.create({
      userId,
      items,
      amount,
      address,
      paymentType: "COD",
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
      $or: [{ paymentMethod: "COD" }, { isPaid: true }],
    })
      .populate("items.product address")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error("Error placing order", error);
    res.status(500).json({ message: "server error", success: false });
  }
};

//get all orders for admin : /api/order/seller
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ paymentMethod: "COD" }, { ispaid: true }],
    })
      .populate("items.product address")
      .sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("Error placing order", error);
    res.status(500).json({ message: "server error", success: false });
  }
};


module.exports = { placeOrderCOD, getUserOrders,getAllOrders };
