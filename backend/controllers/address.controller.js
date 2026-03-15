import addressModel from "../models/address.model.js";

// save and get
export async function saveAddress(req, res) {
  try {
    const address = await addressModel.create(req.body);
    res.json({ message: "✅ Address saved successfully!", address });
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "⚠️ERROR saving address:", err });
  }
}

//! 1 user can have multiple addresses
export async function getAddressesByUserId(req, res) {
  try {
    const addresses = await addressModel.find({ userId: req.params.userId });
    res.json(addresses);
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "⚠️ERROR saving address:", err });
  }
}
