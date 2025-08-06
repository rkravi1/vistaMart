import React, { useState, useEffect } from "react";
import UserMenu from "../../components/Layout/UserMenu";
import Layout from "../../components/Layout/Layout";
import axios from "axios";
import { useAuth } from "../../context/auth";
import moment from "moment";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [auth] = useAuth();
  const [loading, setLoading] = useState(false);

  const getOrders = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/v1/auth/orders");
      setOrders(data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (auth?.token) getOrders();
  }, [auth?.token]);

  return (
    <Layout title="Your Orders">
      <div className="container-fluid p-3">
        <div className="row">
          <div className="col-md-3">
            <UserMenu />
          </div>

          <div className="col-md-9">
            <h2 className="text-center mb-4">Your Orders</h2>

            {loading ? (
              <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : orders.length === 0 ? (
              <p className="text-center text-muted">No orders found.</p>
            ) : (
              orders.map((order, index) => (
                <div className="card mb-4 shadow-sm" key={order._id}>
                  <div className="card-header d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Order #{index + 1}</h5>
                    <small className="text-muted">
                      {moment(order?.createdAt).format("DD MMM YYYY, h:mm A")}
                    </small>
                  </div>

                  <div className="card-body">
                    <table className="table table-bordered mb-3">
                      <thead className="table-light">
                        <tr>
                          <th>Status</th>
                          <th>Buyer</th>
                          <th>Payment</th>
                          <th>Quantity</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <span className={`badge bg-${order.status === "Delivered" ? "success" : "warning"}`}>
                              {order?.status}
                            </span>
                          </td>
                          <td>{order?.buyer?.name}</td>
                          <td>
                            <span className={`badge bg-${order?.payment?.success ? "success" : "danger"}`}>
                              {order?.payment?.success ? "Success" : "Failed"}
                            </span>
                            <br />
                            <small className="text-muted">{order?.payment?.method}</small>
                          </td>
                          <td>{order?.products?.length}</td>
                        </tr>
                      </tbody>
                    </table>

                    <div className="row">
                      {order?.products?.map((product) => (
                        <div className="col-md-6 mb-3" key={product._id}>
                          <div className="card h-100 border-0">
                            <div className="row g-0">
                              <div className="col-4">
                                <img
                                  src={`/api/v1/product/product-photo/${product._id}`}
                                  alt={product.name}
                                  className="img-fluid rounded-start"
                                  style={{ objectFit: "cover", height: "100%" }}
                                />
                              </div>
                              <div className="col-8">
                                <div className="card-body py-2 px-3">
                                  <h6 className="card-title mb-1">{product.name}</h6>
                                  <p className="card-text text-muted small mb-1">
                                    {product.description?.substring(0, 50)}...
                                  </p>
                                  <p className="card-text fw-bold text-primary mb-0">
                                    ₹{product.price?.toLocaleString("en-IN")}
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

export default Orders;