import React, { useState, useEffect } from "react";
import AdminMenu from "../../components/Layout/AdminMenu";
import Layout from "../../components/Layout/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6); // Initially show 6 products

  // Get all products
  const getAllProducts = async () => {
    try {
      const { data } = await axios.get("/api/v1/product/get-product");
      setProducts(data.products);
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while fetching products");
    }
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  // Load More Handler
  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  return (
    <Layout title="All Products | Admin Dashboard">
      <div className="container-fluid py-3">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3 mb-3">
            <AdminMenu />
          </div>

          {/* Main Content */}
          <div className="col-md-9">
            <h2 className="text-center mb-4 fw-bold border-bottom pb-2">
              All Products
            </h2>

            <div className="row g-4">
              {products.slice(0, visibleCount).map((p) => (
                <div className="col-md-4" key={p._id}>
                  <Link
                    to={`/dashboard/admin/product/${p.slug}`}
                    className="text-decoration-none text-dark"
                  >
                    <div className="card h-100 shadow-sm">
                      <img
                        src={`/api/v1/product/product-photo/${p._id}`}
                        className="card-img-top"
                        alt={p.name}
                        style={{ 
                          height: "350px", 
                          width: "100%",           // ensures it stretches to card width
                          objectFit: "cover",      // ensures the image fills the box without distortion
                          objectPosition: "center" // centers the image
                        }}
                      />
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title fw-semibold">{p.name}</h5>
                        <p className="card-text flex-grow-1">
                          {p.description.length > 100
                            ? `${p.description.substring(0, 60)}...`
                            : p.description}
                        </p>
                        <div className="fw-bold text-success">₹ {p.price}</div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            {/* Load More Button */}
            {visibleCount < products.length && (
              <div className="text-center mt-4">
                <button className="btn btn-primary" onClick={handleLoadMore}>
                  Load More
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Products;
