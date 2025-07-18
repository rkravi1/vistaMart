import React, { useState, useEffect } from "react";
import AdminMenu from "../../components/Layout/AdminMenu";
import Layout from "../../components/Layout/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import { Select } from "antd";
import { useNavigate, useParams } from "react-router-dom";

const { Option } = Select;

const UpdateProduct = () => {
  const navigate = useNavigate();
  const { slug } = useParams();

  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [shipping, setShipping] = useState("");
  const [id, setId] = useState("");

  // Get product by slug
  const getSingleProduct = async () => {
    try {
      const { data } = await axios.get(`/api/v1/product/get-product/${slug}`);
      if (data?.success && data.product) {
        const p = data.product;
        setName(p.name);
        setId(p._id);
        setDescription(p.description);
        setPrice(p.price);
        setQuantity(p.quantity);
        setShipping(p.shipping ? "1" : "0");
        setCategory(p.category?._id || "");
      } else {
        toast.error("Product not found");
      }
    } catch (error) {
      console.log("❌ Error loading product:", error.response?.data || error.message);
      toast.error("Error loading product");
    }
  };
//
  const getAllCategories = async () => {
    try {
      const { data } = await axios.get("/api/v1/category/get-category");
      if (data?.success) {
        setCategories(data.category);
      }
    } catch (error) {
      toast.error("Failed to load categories");
    }
  };
  //handle Delete
  // ✅ Delete handler
    const handleDelete = async () => {
    try {
        let confirmDelete = window.confirm("Are you sure you want to delete this product?");
        if (!confirmDelete) return;

        const { data } = await axios.delete(`/api/v1/product/product/${id}`);
        if (data?.success) {
        toast.success("Product deleted successfully");
        navigate("/dashboard/admin/products");
        } else {
        toast.error(data.message || "Delete failed");
        }
    } catch (error) {
        toast.error("Something went wrong during delete");
    }
    };

// ✅ update handler
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const productData = new FormData();
      productData.append("name", name);
      productData.append("description", description);
      productData.append("price", price);
      productData.append("category", category);
      productData.append("quantity", quantity);
      productData.append("shipping", shipping);
      if (photo) productData.append("photo", photo);

      const { data } = await axios.put(`/api/v1/product/update-product/${id}`, productData);

      if (data?.success) {
        toast.success("Product updated successfully");
        navigate("/dashboard/admin/products");
      } else {
        toast.error(data.message || "Update failed");
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    getSingleProduct();
    getAllCategories();
  }, []);

  return (
    <Layout title="Update Product | Ecommerce-App">
      <div className="container-fluid m-3 p-3">
        <div className="row">
          <div className="col-md-3">
            <AdminMenu />
          </div>
          <div className="col-md-9">
            <h1>Update Product</h1>
            <div className="m-1 w-75">
              <form onSubmit={handleUpdate}>
                {/* Category */}
                <Select
                  variant="borderless"
                  placeholder="Select a category"
                  size="large"
                  showSearch
                  className="form-select mb-3"
                  onChange={(value) => setCategory(value)}
                  value={category}
                  required
                >
                  {categories?.map((c) => (
                    <Option key={c._id} value={c._id}>
                      {c.name}
                    </Option>
                  ))}
                </Select>

                {/* Photo Upload */}
                <div className="mb-3 text-center">
                  <label htmlFor="upload-photo" className="btn btn-outline-secondary">
                    {photo ? photo.name : "Upload Photo"}
                    <input
                      type="file"
                      id="upload-photo"
                      name="photo"
                      accept="image/*"
                      onChange={(e) => setPhoto(e.target.files[0])}
                      hidden
                    />
                  </label>
                </div>

                {/* Image Preview */}
                <div className="mb-3 text-center">
                  {photo ? (
                    <img
                      src={URL.createObjectURL(photo)}
                      alt="product-preview"
                      height="200"
                      className="img img-responsive"
                    />
                  ) : (
                    id && (
                      <img
                        src={`/api/v1/product/product-photo/${id}`}
                        alt="product"
                        height="200"
                        className="img img-responsive"
                      />
                    )
                  )}
                </div>

                <input
                  type="text"
                  value={name}
                  placeholder="Product Name"
                  className="form-control mb-3"
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <textarea
                  value={description}
                  placeholder="Product Description"
                  className="form-control mb-3"
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
                <input
                  type="number"
                  value={price}
                  placeholder="Price"
                  className="form-control mb-3"
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
                <input
                  type="number"
                  value={quantity}
                  placeholder="Quantity"
                  className="form-control mb-3"
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />

                {/* Shipping */}
                <Select
                  variant="borderless"
                  placeholder="Select Shipping"
                  size="large"
                  className="w-100 mb-3"
                  onChange={(value) => setShipping(value)}
                  value={shipping === "" ? undefined : shipping}
                >
                  <Option value="0">No</Option>
                  <Option value="1">Yes</Option>
                </Select>

               <div className="mb-3 d-flex gap-2">
                    <button type="submit" className="btn btn-primary">
                        Update Product
                    </button>
                    <button type="button" className="btn btn-danger" onClick={handleDelete}>
                        Delete Product
                    </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default UpdateProduct;
