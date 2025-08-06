import express from "express";
import { isAdmin, requireSignIn } from "./../middlewares/authMiddleware.js";
import {
  brainTreePaymentController,
  braintreeTokenController,
  codOrderController,
  createProductController,
  deleteProductController,
  getProductController,
  getsingleProductController,
  productCategoryProduct,
  productCountController,
  productFiltersController,
  productListController,
  productPhotoController,
  relatedProductController,
  searchProductController,
  updateProductController,
} from "../controller/productController.js";
import formidable from "express-formidable"; // ✅ Correct import

const router = express.Router();

// ✅ Route to create a product
router.post(
  "/create-product",
  requireSignIn,
  isAdmin,
  formidable(), // ✅ Correct middleware usage
  createProductController
);

//get products
router.get("/get-product", getProductController);

//get single product
router.get("/get-product/:slug", getsingleProductController);

//get photo products
router.get("/product-photo/:pid", productPhotoController);

// delete products
router.delete("/product/:pid", deleteProductController);

//update products
router.put(
  "/update-product/:pid",
  requireSignIn,
  isAdmin,
  formidable(), // ✅ Correct middleware usage
  updateProductController
);

//filtter product
router.post("/product-filters", productFiltersController);

//count product
router.get("/product-count", productCountController);

//product per page
router.get("/product-list/:page", productListController);

//search routes
router.get("/search/:keyword", searchProductController);

//smillar product
router.get("/related-product/:pid/:cid", relatedProductController);

//category wish product
router.get("/product-category/:slug", productCategoryProduct);

//payment route
//token
router.get("/braintree/token", braintreeTokenController);

//payments
router.post("/braintree/payment", requireSignIn, brainTreePaymentController);

// COD order route
router.post("/cod-order", requireSignIn, codOrderController);

export default router;
