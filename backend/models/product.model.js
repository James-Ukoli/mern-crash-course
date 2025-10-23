import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // createdat, updatedAT
  }
);

const Product = mongoose.model("Product", productSchema);
/// mongoose will convert Product into products (plural and lowercase first letter)

export default Product;
