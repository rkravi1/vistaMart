import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import AdminMenu from "../../components/Layout/AdminMenu";
import Layout from "../../components/Layout/Layout";
import { useAuth } from "../../context/auth";
import moment from "moment";
import { Select } from "antd";

const { Option } = Select;

const AdminOrders = () => {
  const [status] = useState([
    "Not Process",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ]);
  const [orders, setOrders] = useState([]);
  const [auth] = useAuth();

  // Fetch orders
  const getOrders = async () => {
    try {
      const { data } = await axios.get("/api/v1/auth/all-orders");
      setOrders(data);
    } catch (error) {
      console.log(error);
      toast.error("Error fetching orders");
    }
  };

  useEffect(() => {
    if (auth?.token) getOrders();
  }, [auth?.token]);

  // Handle order status update
  const handleChange = async (orderId, value) => {
    try {
      await axios.put(`/api/v1/auth/order-status/${orderId}`, { status: value });
      toast.success("Status updated");
      getOrders();
    } catch (error) {
      console.log(error);
      toast.error("Error updating status");
    }
  };

  return (
    <Layout title="Admin - Manage Orders">
      <div className="container-fluid py-4">
        <div className="row">
          <div className="col-md-3 mb-4">
            <AdminMenu />
          </div>
          <div className="col-md-9">
            <h3 className="text-center mb-4">All Orders</h3>

            {orders?.length === 0 ? (
              <p className="text-center">No orders found.</p>
            ) : (
              orders?.map((order, index) => (
                <div className="card mb-4 shadow-sm" key={order._id}>
                  <div className="card-header d-flex justify-content-between align-items-center bg-light">
                    <div>
                      <strong>Order #{index + 1}</strong>
                      <br />
                      Buyer: {order?.buyer?.name}
                      <br />
                      Date: {moment(order?.createdAt).format("LL")}
                    </div>
                    <div>
                      <label className="me-2">Status:</label>
                      <Select
                        bordered={false}
                        defaultValue={order?.status}
                        onChange={(value) => handleChange(order._id, value)}
                        style={{ width: 160 }}
                      >
                        {status.map((s, idx) => (
                          <Option key={idx} value={s}>
                            {s}
                          </Option>
                        ))}
                      </Select>
                    </div>
                  </div>

                  <div className="card-body p-3">
                    <p>
                      <strong>Payment:</strong> {order?.payment.success ? "✅ Success" : "❌ Failed"} <br />
                      <strong>Products:</strong> {order?.products?.length}
                    </p>
                    <div className="row">
                      {order?.products?.map((product) => (
                        <div
                          className="col-md-6 mb-3 d-flex align-items-stretch"
                          key={product._id}
                        >
                          <div className="card w-100">
                            <div className="row g-0">
                              <div className="col-md-4">
                                <img
                                  src={`/api/v1/product/product-photo/${product._id}`}
                                  className="img-fluid rounded-start"
                                  alt={product.name}
                                />
                              </div>
                              <div className="col-md-8">
                                <div className="card-body">
                                  <h5 className="card-title">{product.name}</h5>
                                  <p className="card-text">
                                    {product.description.substring(0, 50)}...
                                  </p>
                                  <p className="card-text">
                                    <small className="text-muted">
                                      ₹{product.price}
                                    </small>
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminOrders;
