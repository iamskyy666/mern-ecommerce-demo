import express from "express";
import {
  addToCart,
  getCartByUserId,
  removeItem,
  updateQty,
} from "../controllers/cart.controller.js";

const cartRouter = express.Router();

cartRouter.get("/:userId", getCartByUserId);
cartRouter.post("/add", addToCart);
cartRouter.post("/remove", removeItem);
cartRouter.post("/update", updateQty);

export default cartRouter;
