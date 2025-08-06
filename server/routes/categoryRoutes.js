import express from "express";
import { isAdmin, requireSignIn } from "./../middlewares/authMiddleware.js";
import {
  categoryController,
  CreateCategoryController,
  deleteCategoryController,
  singleCategoryController,
  updateCategoyController,
} from "../controller/categoryController.js";

const Router = express.Router();

//router

//create category
Router.post(
  "/create-category",
  requireSignIn,
  isAdmin,
  CreateCategoryController
);

//create category
Router.put(
  "/update-category/:id",
  requireSignIn,
  isAdmin,
  updateCategoyController
);

//getall category
Router.get("/get-category", categoryController);

//single get categort
Router.get("/single-category/:slug", singleCategoryController);

//delete category
Router.delete(
  "/delete-category/:id",
  requireSignIn,
  isAdmin,
  deleteCategoryController
);
export default Router;
