import React, { useState } from 'react';
import Layout from '../../components/Layout/Layout';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/auth';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [auth, setAuth] = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/v1/auth/login", {
        email,
        password,
      });

      if (res && res.data.success) {
        toast.success(res.data.message);

        // Save to context
        setAuth({
          ...auth,
          user: res.data.user,
          token: res.data.token,
        });

        // Save to localStorage
        localStorage.setItem("auth", JSON.stringify(res.data));

        // Redirect to intended page or home
        navigate(location.state || "/");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <Layout title="Login - Ecommerce App">
      <div
        className="d-flex justify-content-center align-items-center min-vh-100"
        style={{ backgroundImage: "linear-gradient(to right, #0d6efd, #fd7e14)" }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-4">
              <div className="card shadow p-4 rounded-4 bg-white">
                <h3 className="text-center mb-4 text-primary">Login</h3>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary w-100">
                    Login
                  </button>
                </form>

                <div className="text-center mt-3">
                  <small>
                    Don't have an account? <a onClick={() => navigate("/register")}
                      style={{ cursor: "pointer", color: "#0d6efd" }}>Register here</a>
                  </small>
                </div>

                <div className="text-center mt-2">
                  <small>
                    <span
                      onClick={() => navigate("/forgot-password")}
                      style={{ cursor: "pointer", color: "#0d6efd" }}
                    >
                      Forgot Password?
                    </span>
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Login;
