const User = require("../models/user.model");

//update user cartData: /api/cart/update

const updateCart = async (req, res) => {
 try{ const userId = req.user;
  const { cartItems } = req.body;
  const updatedUser = await User.findByIdAndUpdate(
    userId,
    { cartData: cartItems },
    { new: true }
  );
  if(!updatedUser){
    return res.satatus(404).json({message:"user not found",success:false});
  }
  res.status(200).json({updatedUser,success:true});}
  catch(error){
    res.status(500).json({message:"server error",success:false});
  }
};

module.exports = {updateCart}