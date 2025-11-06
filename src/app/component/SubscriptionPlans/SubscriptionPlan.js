"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";

export default function SubscriptionPlan() {
  const [subscriptionData, setSubscriptionData] = useState([]);
  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = async () => {
    try {
      let resp = await FatechApi(Endpoints.subscription);
      if (resp && resp.status == true) {
        let item = resp?.data[0];
        localStorage.setItem("selectedSubscriptionPlan", JSON.stringify(item));
        setSubscriptionData(resp?.data);
      }
    } catch (e) {
  if (e.response) {
    const { status, data } = e.response;

    if (status === 401) {
      // Handle session expiration
      localStorage.removeItem("token");
      localStorage.removeItem("user"); // or any other session data
      ToastMessage.Error("Session expired. Please login again.");
      window.location.href = "/login";
    } else if (data && data.message) {
      ToastMessage.Error(data.message);
    } else {
      ToastMessage.Error("Something went wrong. Please try again.");
    }
  } else {
    ToastMessage.Error("Something went wrong. Please try again.");
  }
}
  };

  const selectedPlan = (item) => {
    localStorage.setItem("selectedSubscriptionPlan", JSON.stringify(item));
  };

  return (
    <section className="plansSection py-100">
      <div className="container">
        <h2 className="text-center primary-color fw-bold">Our Product</h2>
        <p className="text-center primary-color fs-24">
          Choose the perfect plan for fresh,chemical-free produce delivered at
          your doorstep.
        </p>

        <ul
          className="row nav nav-tabs my-4 border-0 row-gap-2"
          id="planTabs"
          role="tablist"
        >
          {subscriptionData.map((item, index) => {
            return (
              <li
                className="col-lg-4 col-md-6 nav-item"
                role="presentation"
                onClick={() => {
                  selectedPlan(item);
                }}
                key={index}
              >
                <button
                  className={
                    index == 0 ? "nav-link tab-box active" : "nav-link tab-box"
                  }
                  id={"tab_" + index}
                  data-bs-toggle="tab"
                  data-bs-target={"#veg_" + index}
                  type="button"
                  role="tab"
                >
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <div className="price">
                        ₹ {item.prices[0]?.amount}
                        <span className="">
                          /{item.prices[0]?.duration?.name}
                        </span>
                      </div>
                      <div className="fw-medium">{item.name}</div>
                      <span className="fs-12 Lh-12">{item.description}</span>
                    </div>
                    <div>
                      <div className="tab-icon ms-3">
                        <img src={item.icon} alt="" />
                      </div>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="tab-content" id="planTabsContent">
          {subscriptionData.map((item, index) => {
            return (
              <div
                className={
                  index == 0 ? "tab-pane fade show active" : "tab-pane fade"
                }
                id={"veg_" + index}
                role="tabpanel"
              >
                <div className="card p-4">
                  <div className="row align-items-center">
                    <div className="col-lg-6">
                      <img
                        src="assets/images/home/plan.png"
                        className="img-fluid rounded w-100"
                        alt="Vegetable Box"
                      />
                    </div>
                    <div className="col-lg-6 primary-color mt-4 mt-lg-0 text-lg-left text-center">
                      <h4 className="subscription-title fw-medium fs-28">
                        {item.name}
                      </h4>
                      <p>{item.description}.</p>
                      <div className="price_button mb-3 mt-4 d-flex justify-content-between">
                        <div className="price fs-38">
                          ₹ {item.prices[0]?.amount}
                          <span className="">
                            /{item.prices[0]?.duration?.name}
                          </span>
                        </div>
                        <button className="subscribe-btn mb-3 d-inline-block">
                          <Link href="/form-to-fork" className="d-inline-block">
                            Subscribe
                          </Link>
                        </button>
                      </div>
                      <div className="row benifites">
                        <div className="col-6 text-start">
                          <strong>What’s Included</strong>
                          <ul className="ps-3">
                            {item.prices[0]?.subscription_inclusions.map(
                              (includeitem, includeindex) => {
                                return (
                                  <li key={includeindex}>
                                    {includeitem.name} - {includeitem.qty}
                                  </li>
                                );
                              }
                            )}
                          </ul>
                        </div>
                        <div className="col-6 text-start">
                          <strong>Delivery Information</strong>
                          <ul className="ps-3">
                            {/* <li>Free delivery above ₹1000</li> */}
                            <li>Scheduled delivery</li>
                            <li>Eco-friendly packaging</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
