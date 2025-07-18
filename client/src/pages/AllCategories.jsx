import React from "react";
import Layout from "../components/Layout/Layout";
import useCategory from "../hooks/useCategory";
import { Link } from "react-router-dom";

const AllCategories = () => {
  const categories = useCategory();

  return (
    <Layout title="All Categories - Explore Products by Category">
      <div className="container mt-5 pt-4">
        <h2 className="text-center mb-4">Explore Categories</h2>
        <div className="row justify-content-center">
          {categories.map((c) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" key={c._id}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body d-flex flex-column justify-content-center text-center">
                  <Link
                    to={`/category/${c.slug}`}
                    className="btn btn-outline-success fw-semibold"
                  >
                    {c.name}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default AllCategories;
