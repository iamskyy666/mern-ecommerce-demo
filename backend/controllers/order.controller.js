import cartModel from "../models/cart.model.js";
import orderModel from "../models/order.model.js";
import productModel from "../models/product.model.js";

export const placeOrder = async (req, res) => {
  try {
    const { userId, address } = req.body;

    // Get cart
    const cart = await cartModel
      .findOne({ userId })
      .populate("items.productId");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "⚠️Internal server error" });
    }

    // Prepare order-items
    const orderItems = cart.items.map((item) => ({
      productId: item.productId._id,
      quantity: item.quantity,
      price: item.productId.price,
    }));

    // Calculate Total Amt.
    const totalAmont = orderItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );

    // Decrement stock from products
    for (let item of cart.items) {
      await productModel.findByIdAndUpdate(item.productId._id, {
        $inc: { stock: -item.quantity },
      });
    }

    // Create Order
    const order = await orderModel.create({
      userId,
      items: orderItems,
      address,
      totalAmont,
      paymentMethod: "COD",
    });

    // Clear cart
    await cartModel.findOneAndUpdate({ userId }, { items: [] });

    // return success message!
    res
      .status(201)
      .json({ message: "✅ Order placed successfully!", orderId: order._id });
  } catch (err) {
    console.log("ERROR:", err.message);
    res.status(500).json({ message: "⚠️Server Error", err });
  }
};
