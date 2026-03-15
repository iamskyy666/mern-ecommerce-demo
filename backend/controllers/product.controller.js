import productModel from "../models/product.model.js";

// CRUD
export const createProduct = async (req, res) => {
  try {
    const product = await productModel.create(req.body);
    res.json({
      message: "✅ Product created successfully!",
      product,
    });
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "⚠️Server Error:", err });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const { search, category } = req.query;
    let filter = {};
    if (search) {
      filter.title = { $regex: search, $options: "i" }; // case-insensitive
    }
    if (category) {
      filter.category = category;
    }
    const products = await productModel.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "⚠️Server Error:", err });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await productModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }, // modern approach - { returnDocument: 'after' }
    );
    res.json({
      message: "✅ Product updated successfully!",
      updatedProduct,
    });
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "⚠️Server Error:", err });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.params.id);
    res.json({ message: "✅ Product deleted successfully!" });
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "⚠️Server Error:", err });
  }
};
