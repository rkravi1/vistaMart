import React from "react";
import Layout from "./../components/Layout/Layout";

const About = () => {
  return (
    <Layout title={'About us Ecommerce-App'}>
      <div className="row contactus ">
        <div className="col-md-6 ">
          <img
            src="/images/about.jpeg"
            alt="contactus"
            style={{ width: "100%" }}
          />
        </div>
        <div className="col-md-4">
          <p className="text-justify mt-2">
            An E-commerce website is an online platform that allows businesses and individuals to buy and sell products or services over the internet. It provides a convenient way for customers to browse items, place orders, make payments, and track deliveries from anywhere at any time. E-commerce websites typically include features like product listings, shopping carts, secure checkout, user authentication, order history, and customer support. Businesses benefit by reaching a wider audience without the limitations of physical stores. 
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default About;
