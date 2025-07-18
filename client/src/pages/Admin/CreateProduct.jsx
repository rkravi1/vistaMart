import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout/Layout';
import AdminMenu from '../../components/Layout/AdminMenu';
import toast from 'react-hot-toast';
import axios from 'axios';
import { Select } from 'antd';
import { Navigate, useNavigate } from 'react-router-dom';

const { Option } = Select;

const CreateProduct = () => {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [quantity, setQuantity] = useState('');
  const [shipping, setShipping] = useState('');

  // Get all categories
  const getAllCategories = async () => {
    try {
      const { data } = await axios.get('/api/v1/category/get-category');
      if (data?.success) {
        setCategories(data?.category);
      }
    } catch (error) {
      console.log(error);
      toast.error('Failed to load categories');
    }
  };

  useEffect(() => {
    getAllCategories();
  }, []);

  // Handle Product Submit
  const handleCreateProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const productData = new FormData();
      productData.append('name', name);
      productData.append('description', description);
      productData.append('price', price);
      productData.append('category', category);
      productData.append('quantity', quantity);
      productData.append('shipping', shipping);
      productData.append('photo', photo);

      const { data } = await axios.post('/api/v1/product/create-product', productData);

      if (data?.success) {
        toast.success('Product created successfully');
        navigate('/dashboard/admin/products')
        // Optional: Reset form
        setName('');
        setDescription('');
        setPrice('');
        setCategory('');
        setQuantity('');
        setShipping('');
        setPhoto('');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error('Something went wrong while creating product');
    }
  };

  return (
    <Layout title={'Create Product | Ecommerce-App'}>
      <div className="container-fluid m-3 p-3">
        <div className="row">
          <div className="col-md-3">
            <AdminMenu />
          </div>
          <div className="col-md-9">
            <h1>Create Product</h1>
            <div className="m-1 w-75">
              <form onSubmit={handleCreateProductSubmit}>
                {/* Category Select */}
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

               {/* Photo Upload Button */}
                <div className="mb-3">
                  <label htmlFor="upload-photo" className="btn btn-outline-secondary">
                    {photo ? photo.name : 'Upload Photo'}
                    <input
                      type="file"
                      id="upload-photo"
                      name="photo"
                      accept="image/*"
                      onChange={(e) => setPhoto(e.target.files[0])}
                      hidden
                      required // Optional: Only if photo is mandatory
                    />
                  </label>
                </div>

                {/* Show Image Preview */}
                {photo && (
                  <div className="mb-3">
                    <img
                      src={URL.createObjectURL(photo)}
                      alt="product-preview"
                      height="200"
                      className="img img-responsive"
                      style={{ objectFit: "cover", borderRadius: "8px" }} // optional styling
                    />
                  </div>
                )}

                {/* Name */}
                <div className="mb-3">
                  <input
                    type="text"
                    value={name}
                    placeholder="Enter Product Name"
                    className="form-control"
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                {/* Description */}
                <div className="mb-3">
                  <textarea
                    value={description}
                    placeholder="Enter Product Description"
                    className="form-control"
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>

                {/* Price */}
                <div className="mb-3">
                  <input
                    type="number"
                    value={price}
                    placeholder="Enter Product Price"
                    className="form-control"
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>

                {/* Quantity */}
                <div className="mb-3">
                  <input
                    type="number"
                    value={quantity}
                    placeholder="Enter Quantity"
                    className="form-control"
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                  />
                </div>

                {/* Shipping */}
                <div className="mb-3">
                  <Select
                    variant="borderless"
                    placeholder="Select Shipping"
                    size="large"
                    className="w-100 mb-3" // ✅ Use width utility instead of Bootstrap form-select
                    onChange={(value) => setShipping(value)}
                    value={shipping === "" ? undefined : shipping} // ✅ Show placeholder when no value
                  >
                    <Option value="0">No</Option>
                    <Option value="1">Yes</Option>
                  </Select>
                </div>


                {/* Submit */}
                <div className="mb-3">
                  <button className="btn btn-primary" type="submit" onSubmit={handleCreateProductSubmit}>
                    Create Product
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

export default CreateProduct;
