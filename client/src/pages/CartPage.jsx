import React, { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";
import { useCart } from "../context/cart";
import { useAuth } from "../context/auth";
import { useNavigate } from "react-router-dom";
import DropIn from "braintree-web-drop-in-react";
import axios from "axios";
import toast from "react-hot-toast";

const CartPage = () => {
  const [auth] = useAuth();
  const { cart, setCart } = useCart();
  const [clientToken, setClientToken] = useState();
  const [instance, setInstance] = useState("");
  const [loading, setLoading] = useState(false);
  const [visibleItems, setVisibleItems] = useState(6); // For Load More
  const navigate = useNavigate();

  const totalPrice = () => {
    try {
      let total = 0;
      cart?.forEach((item) => {
        total += item.price;
      });
      return total.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
      });
    } catch (error) {
      console.log(error);
    }
  };

  const removeCartItem = (pid) => {
    try {
      const updatedCart = cart.filter((item) => item._id !== pid);
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    } catch (error) {
      console.log(error);
    }
  };

  const getToken = async () => {
    try {
      const { data } = await axios.get("/api/v1/product/braintree/token");
      setClientToken(data?.clientToken);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getToken();
  }, [auth?.token]);

  const handlePayment = async () => {
    try {
      setLoading(true);
      const { nonce } = await instance.requestPaymentMethod();
      const { data } = await axios.post("/api/v1/product/braintree/payment", {
        nonce,
        cart,
      });
      setLoading(false);
      localStorage.removeItem("cart");
      setCart([]);
      navigate("/dashboard/user/orders");
      toast.success("Payment Completed Successfully ");
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <Layout title="Your Cart - Ecommerce App">
      <div className="container py-4">
        <div className="row mb-4">
          <div className="col-12 text-center bg-light">
            <h2>
              {auth?.token ? `Hello, ${auth?.user?.name}` : "Welcome Guest"}
            </h2>
            <p className="lead">
              {cart?.length
                ? `You have ${cart.length} item(s) in your cart`
                : "Your cart is empty"}
            </p>
          </div>
        </div>

        <div className="row">
          {/* Cart Items */}
          <div className="col-md-8">
            {cart?.slice(0, visibleItems).map((p) => (
              <div className="card mb-3 shadow-sm" key={p._id}>
                <div className="row g-0">
                  <div className="col-md-4">
                    <img
                      src={`/api/v1/product/product-photo/${p._id}`}
                      alt={p.name}
                      className="img-fluid rounded-start"
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                  </div>
                  <div className="col-md-8">
                    <div className="card-body">
                      <h5 className="card-title">{p.name}</h5>
                      <p className="card-text text-muted">
                        {p.description?.substring(0, 100)}...
                      </p>
                      <p className="card-text fw-bold">Price: ₹{p.price}</p>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => removeCartItem(p._id)}
                      >
                        Remove Item
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {/* Load More Button */}
            {visibleItems < cart.length && (
              <div className="text-center mb-3">
                <button
                  className="btn btn-primary"
                  onClick={() => setVisibleItems(visibleItems + 6)}
                >
                  Load More
                </button>
              </div>
            )}
          </div>

          {/* Cart Summary */}
          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <h4>Cart Summary</h4>
              <p>Total | Checkout | Payment</p>
              <hr />
              <p>Total: <strong>{totalPrice()}</strong></p>
              <p className="text-muted">Shipping and taxes calculated at checkout.</p>
              {auth?.user?.address ? (
                <>
                  <div className="mb-3">
                    <h6>Shipping Address</h6>
                    <p>{auth.user.address}</p>
                    <button
                      className="btn btn-outline-warning btn-sm"
                      onClick={() => navigate("/dashboard/user/profile")}
                    >
                      Update Address
                    </button>
                  </div>
                </>
              ) : (
                <div className="mb-3">
                  {auth?.token ? (
                    <button
                      className="btn btn-outline-warning"
                      onClick={() => navigate("/dashboard/user/profile")}
                    >
                      Add Shipping Address
                    </button>
                  ) : (
                    <button
                      className="btn btn-outline-warning"
                      onClick={() => navigate("/login", { state: "/cart" })}
                    >
                      Please Login to Checkout
                    </button>
                  )}
                </div>
              )}

              <div className="mt-2">
                {!clientToken || !cart?.length ? (
                  ""
                ) : (
                  <>
                    <DropIn
                      options={{
                        authorization: clientToken,
                        paypal: {
                          flow: "vault",
                        },
                      }}
                      onInstance={(instance) => setInstance(instance)}
                    />
                    <button
                      className="btn btn-primary"
                      onClick={handlePayment}
                      disabled={loading || !instance || !auth?.user?.address}
                    >
                      {loading ? "Processing ...." : "Make Payment"}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CartPage;
