import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
} from "../controllers/product.controller.js";

const productsRouter = express.Router();

productsRouter.post("/add", createProduct);
productsRouter.get("/", getAllProducts);
productsRouter.put("/update/:id", updateProduct);
productsRouter.delete("/delete/:id", deleteProduct);

export default productsRouter;
