const Product = require("../models/Product");

// CREATE
exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
  console.error("BACKEND ERROR 👉", error);
  res.status(500).json({
    message: "Server Error",
    error: error.message
  });
}
};

// READ ALL
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  }catch (error) {
  console.error("BACKEND ERROR 👉", error);
  res.status(500).json({
    message: "Server Error",
    error: error.message
  });
}
};

// READ ONE
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (error) {
  console.error("BACKEND ERROR 👉", error);
  res.status(500).json({
    message: "Server Error",
    error: error.message
  });
}
};

// UPDATE
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(product);
  } catch (error) {
  console.error("BACKEND ERROR 👉", error);
  res.status(500).json({
    message: "Server Error",
    error: error.message
  });
}
};

// DELETE
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (error) {
  console.error("BACKEND ERROR 👉", error);
  res.status(500).json({
    message: "Server Error",
    error: error.message
  });
}
};
