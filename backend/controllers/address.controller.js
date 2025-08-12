const Address = require("../models/address.model");

//add address : /api/address/add

const addAddress = async (req, res) => {
  try {
    const userId = req.user;
    const { address } = req.body;
    await Address.create({
      ...address,
      userId,
    });
    res
      .status(201)
      .json({ message: "address added successfully", success: true });
  } catch (error) {
    console.error("Error placing order", error);
    res.status(500).json({ message: "server error", success: false });
  }
};

//get address : /api/address/get

const getAddress = async (req,res) => {
    try {
        const userId = req.user;
        const addresses = await Address.find({userId}).sort({createdAt: -1});
        res.status(201).json({success:true,addresses,})
    } catch (error) {
         console.error("Error placing order", error);
    res.status(500).json({ message: "server error", success: false }); 
    }
}


module.exports = {addAddress,getAddress}