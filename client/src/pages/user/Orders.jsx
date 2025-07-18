import React, { useState, useEffect } from "react";
import UserMenu from "../../components/Layout/UserMenu";
import Layout from "./../../components/Layout/Layout";
import axios from "axios";
import { useAuth } from "../../context/auth";
import moment from "moment";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [auth] = useAuth();

  const getOrders = async () => {
    try {
      const { data } = await axios.get("/api/v1/auth/orders");
      setOrders(data);
    } catch (error) {
      console.log(error);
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
            <h2 className="text-center mb-4">All Orders</h2>

            {orders?.map((order, index) => (
              <div className="card mb-4 shadow-sm" key={order._id}>
                <div className="card-body">
                  <h5 className="card-title">Order #{index + 1}</h5>
                  <table className="table table-bordered table-striped">
                    <thead className="table-light">
                      <tr>
                        <th>Status</th>
                        <th>Buyer</th>
                        <th>Date</th>
                        <th>Payment</th>
                        <th>Quantity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>{order?.status}</td>
                        <td>{order?.buyer?.name}</td>
                        <td>{moment(order?.createdAt).fromNow()}</td>
                        <td>{order?.payment?.success ? "Success" : "Failed"}</td>
                        <td>{order?.products?.length}</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="row">
                    {order?.products?.map((product) => (
                      <div
                        className="col-md-6 mb-3"
                        key={product._id}
                      >
                        <div className="card h-100">
                          <div className="row g-0">
                            <div className="col-4">
                              <img
                                src={`/api/v1/product/product-photo/${product._id}`}
                                alt={product.name}
                                className="img-fluid rounded-start"
                              />
                            </div>
                            <div className="col-8">
                              <div className="card-body">
                                <h6 className="card-title">{product.name}</h6>
                                <p className="card-text text-muted">
                                  {product.description?.substring(0, 50)}...
                                </p>
                                <p className="card-text fw-bold">
                                  ₹{product.price}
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
            ))}

            {orders.length === 0 && (
              <p className="text-center text-muted">No orders found.</p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Orders;
