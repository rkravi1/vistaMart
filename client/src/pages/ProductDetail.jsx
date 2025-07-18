import React, { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate(); // ✅ Required for navigation
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  // ✅ Get single product
  const getProduct = async () => {
    try {
      const { data } = await axios.get(`/api/v1/product/get-product/${slug}`);
      if (data?.success) {
        setProduct(data.product);
        getSimilarProducts(data.product._id, data.product.category._id);
      } else {
        console.error("Product not found");
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  // ✅ Get related products
  const getSimilarProducts = async (pid, cid) => {
    try {
      const { data } = await axios.get(`/api/v1/product/related-product/${pid}/${cid}`);
      setRelatedProducts(data?.products || []);
    } catch (err) {
      console.error("Error fetching related products:", err);
    }
  };

  useEffect(() => {
    if (slug) getProduct();
  }, [slug]);

  return (
    <Layout title={`Product Details - ${product?.name || "Loading..."}`}>
      <div className="container mt-4">
        <h2 className="text-center mb-4">Product Details</h2>

        {product ? (
          <div className="row align-items-center">
            <div className="col-md-5 text-center">
              <img
                src={`/api/v1/product/product-photo/${product._id}`}
                alt={product.name}
                className="img-fluid rounded shadow"
                style={{ maxHeight: "300px", width: "350px" }}
              />
            </div>
            <div className="col-md-6 product-details-info">
              <h4>Name: {product.name}</h4>
              <p>Description: {product.description}</p>
              <h6>
                Price:{" "}
                {product.price.toLocaleString("en-IN", {
                    style: "currency",
                    currency: "INR",
                  })}

              </h6>
              <h6>Category: {product?.category?.name}</h6>
              <button className="btn btn-secondary mt-2">ADD TO CART</button>
            </div>
          </div>
        ) : (
          <p className="text-center">Loading...</p>
        )}

        <hr />
        <div className="row container similar-products">
          <h4>Similar Products ➡️</h4>
          {relatedProducts.length < 1 && (
            <p className="text-center">No Similar Products found</p>
          )}
          <div className="d-flex flex-wrap">
            {relatedProducts?.map((p) => (
              <div className="card m-2" style={{ width: "18rem" }} key={p._id}>
                <img
                  src={`/api/v1/product/product-photo/${p._id}`}
                  className="card-img-top"
                  alt={p.name}
                />
                <div className="card-body">
                  <h5 className="card-title">{p.name}</h5>
                  <p className="card-text">{p.description.substring(0, 60)}...</p>
                  <p className="card-text">
                    <strong>
                      {p.price.toLocaleString("en-IN", {
                        style: "currency",
                        currency: "INR",
                      })}

                    </strong>
                  </p>
                  <button
                    className="btn btn-info"
                    onClick={() => navigate(`/product/${p.slug}`)}
                  >
                    More Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;
