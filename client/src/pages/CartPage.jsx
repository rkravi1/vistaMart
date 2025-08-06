// CartPage.js
import React, { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";
import { useCart } from "../context/Cart.jsx";
import { useAuth } from "../context/auth";
import { useNavigate } from "react-router-dom";
import DropIn from "braintree-web-drop-in-react";
import axios from "axios";
import toast from "react-hot-toast";

const CartPage = () => {
  const [auth] = useAuth();
  const { cart, setCart } = useCart();
  const [clientToken, setClientToken] = useState(null);
  const [instance, setInstance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [visibleItems, setVisibleItems] = useState(6);
  const navigate = useNavigate();

  const totalPrice = () => {
    return cart.reduce((acc, item) => acc + item.price, 0).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
    });
  };

  const removeCartItem = (pid) => {
    const updatedCart = cart.filter((item) => item._id !== pid);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const getToken = async () => {
    try {
      const { data } = await axios.get("/api/v1/product/braintree/token");
      setClientToken(data?.clientToken);
    } catch (error) {
      console.error("Error fetching Braintree token:", error);
    }
  };

  useEffect(() => {
    if (auth?.token) getToken();
  }, [auth?.token]);

  const handlePayment = async () => {
    if (!instance) return;

    try {
      setLoading(true);
      const { nonce } = await instance.requestPaymentMethod();
      const { data } = await axios.post("/api/v1/product/braintree/payment", { nonce, cart });

      if (data.success) {
        toast.success("Payment Completed Successfully");
        localStorage.removeItem("cart");
        setCart([]);
        navigate("/dashboard/user/orders");
      } else {
        toast.error("Payment failed. Try again.");
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast.error("Something went wrong with payment");
    } finally {
      setLoading(false);
    }
  };

 const handleCODOrder = async () => {
    try {
      const { data } = await axios.post(
        "/api/v1/product/cod-order",
        { cart },
        {
          headers: {
            Authorization: auth?.token,
          },
        }
      );

      if (data?.success) {
        toast.success("COD order placed successfully!");
        localStorage.removeItem("cart");
        setCart([]);
        navigate("/dashboard/user/orders");
      } else {
        toast.error(data.message || "Something went wrong with COD.");
      }
    } catch (error) {
      console.log("COD error: ", error);
      toast.error("COD order failed");
    }
  };

  return (
    <Layout title="Your Cart - Ecommerce App">
      <div className="container py-4">
        <div className="row mb-4 text-center bg-light">
          <h2>{auth?.token ? `Hello, ${auth?.user?.name}` : "Welcome Guest"}</h2>
          <p className="lead">
            {cart?.length ? `You have ${cart.length} item(s) in your cart` : "Your cart is empty"}
          </p>
        </div>

        <div className="row">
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
                      <p className="text-muted">{p.description?.substring(0, 100)}...</p>
                      <p className="fw-bold">Price: ₹{p.price}</p>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => removeCartItem(p._id)}>
                        Remove Item
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {visibleItems < cart.length && (
              <div className="text-center mb-3">
                <button className="btn btn-primary" onClick={() => setVisibleItems((prev) => prev + 6)}>
                  Load More
                </button>
              </div>
            )}
          </div>

          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <h4>Cart Summary</h4>
              <hr />
              <p>Total: <strong>{totalPrice()}</strong></p>

              {auth?.user?.address ? (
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
              ) : (
                <button
                  className="btn btn-outline-warning"
                  onClick={() => navigate(auth?.token ? "/dashboard/user/profile" : "/login", { state: "/cart" })}
                >
                  {auth?.token ? "Add Shipping Address" : "Please Login to Checkout"}
                </button>
              )}

              {clientToken && cart?.length > 0 && (
                <>
                  <DropIn
                    options={{ authorization: clientToken, paypal: { flow: "vault" } }}
                    onInstance={(instance) => setInstance(instance)}
                  />
                  <button
                    className="btn btn-primary mt-2"
                    onClick={handlePayment}
                    disabled={loading || !instance || !auth?.user?.address}
                  >
                    {loading ? "Processing..." : "Make Payment"}
                  </button>
                </>
              )}
              <button onClick={handleCODOrder} className="btn btn-primary mt-1">
                  Cash On Delivery
                </button>
            </div>
            
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CartPage;