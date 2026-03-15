import { Router } from "express";
import {
  getAddressesByUserId,
  saveAddress,
} from "../controllers/address.controller.js";

const addressRouter = Router();

addressRouter.post("/add", saveAddress);
addressRouter.get("/:userId", getAddressesByUserId);

export default addressRouter;
