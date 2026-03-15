import CartModel from "../models/cart.model.js";

// CRUD

export async function addToCart(req, res) {
  try {
    const { userId, productId } = req.body;

    let cart = await CartModel.findOne({ userId });

    if (!cart) {
      cart = new CartModel({
        userId,
        items: [{ productId, quantity: 1 }],
      });

      await cart.save();

      return res.json({
        message: "✅ Item added to cart!",
        cart,
      });
    }

    const item = cart.items.find((i) => i.productId.toString() === productId);

    if (item) {
      item.quantity += 1;
    } else {
      cart.items.push({ productId, quantity: 1 });
    }

    await cart.save();

    res.json({
      message: "✅ Item added to cart!",
      cart,
    });
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "⚠️Server Error", err });
  }
}

export async function removeItem(req, res) {
  try {
    const { userId, productId } = req.body;
    const cart = await CartModel.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ nessage: "⚠️Cart not found!" });
    }
    cart.items = cart.items.filter((i) => i.productId.toString() !== productId);
    await cart.save();
    res.json({
      message: " ✔️ Item removed from cart!",
      cart,
    });
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "⚠️Server Error:", err });
  }
}

export async function updateQty(req, res) {
  try {
    const { userId, productId, quantity } = req.body;
    const cart = await CartModel.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ nessage: "⚠️Cart not found!" });
    }
    const item = cart.items.find((i) => i.productId.toString() === productId);
    if (!item) {
      return res.status(404).json({ message: "⚠️ Item not found in cart!" });
    }
    item.quantity = quantity;
    await cart.save();
    res.json({
      message: " ✅ Item updated successfully!",
      cart,
    });
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "⚠️Server Error:", err });
  }
}

export async function getCartByUserId(req, res) {
  try {
    const { userId } = req.params;
    const cart = await CartModel.findOne({ userId }).populate(
      "items.productId",
    );
    res.json(cart);
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "⚠️Server Error:", err });
  }
}
