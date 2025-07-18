import React from "react";
import Layout from "./../components/Layout/Layout";
import { useSearch } from "../context/Search";
import { Link } from "react-router-dom";

const Search = () => {
  const { values } = useSearch(); // ✅ Correct object destructuring

  return (
    <Layout title={"Search Results"}>
      <div className="container">
        <div className="text-center">
          <h1>Search Result</h1>
          <h6>
            {values?.results.length < 1
              ? "No Product Found"
              : `${values?.results.length} Products Found`}
          </h6>

          <div className="d-flex flex-wrap gap-4 justify-content-center mt-4">
            {values?.results.map((product) => (
              <div className="card" style={{ width: "18rem" }} key={product._id}>
                <img
                  src={`/api/v1/product/product-photo/${product._id}`}
                  className="card-img-top"
                  alt={product.name}
                />
                <div className="card-body">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text">
                    {product.description.length > 60
                      ? product.description.substring(0, 60) + "..."
                      : product.description}
                  </p>
                  <p className="card-text fw-bold">₹{product.price}</p>
                  <Link to={`/product/${product.slug}`} className="btn btn-primary ms-1">
                    View Details
                  </Link>
                  <button className="btn btn-secondary ms-1">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Search;
