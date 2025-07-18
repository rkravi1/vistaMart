import React from "react";
import Layout from "./../components/Layout/Layout";

const Policy = () => {
  return (
    <Layout title={'Policy Ecommerce-App'}>
      <div className="row contactus ">
        <div className="col-md-6 ">
          <img
            src="/images/contactus.jpeg"
            alt="contactus"
            style={{ width: "100%" }}
          />
        </div>
        <div className="col-md-4">
          <p>Data Collection</p>
          <p>Purpose of Data</p>
          <p>Data Protection</p>
          <p>Third-Party Sharing</p>
          <p>User Control</p>
          <p>Usage Information</p>
          <p>Contact Us</p>
        </div>
      </div>
    </Layout>
  );
};

export default Policy;
