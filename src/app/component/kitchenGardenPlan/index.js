"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";
import { useRouter } from "next/navigation";

export default function KitchenGardenPlan({ cmsData }) {
  const [subscriptionData, setSubscriptionData] = useState([]);
  const [selectedPlanData, setSelectedPlanData] = useState("");
  const [activeTab, setActiveTab] = useState("Quantity");
  const [selectedQuantity, setSelectedQuantity] = useState("");
  const [ServiceData, setServiceData] = useState([]);
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [selectedTimingId, setSelectedTimingId] = useState("");
  const [selectedAreaId, setSelectedAreaId] = useState("");

  const [priceData, setPriceData] = useState("");

  const router = useRouter();

  var token = null;
  if (typeof window !== "undefined" && window.localStorage) {
    token = localStorage.getItem("token");
  }

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = async () => {
    try {
      let resp = await FatechApi(Endpoints.kitchenGarden);
      if (resp && resp.status == true) {
        let item = resp?.data[0];
        setSelectedPlanData(item);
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

  const handleQuantitySelect = (id) => {
    const filteredService = selectedPlanData?.prices.filter(
      (p) => p.quantity?.id === id
    );
    setSelectedQuantity(id);
    setServiceData(filteredService);
    setSelectedServiceId("");
    setSelectedTimingId("");
    setPriceData("");

    // Auto-navigate to Service tab
    setTimeout(() => {
      setActiveTab("Service");
    }, 300);

  };

  const handleCheckout = async () => {
    if (!priceData) {
      ToastMessage.Error("Please select all required options: quantity, service, timing, and area.");
      return;
    }

    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.setItem("selectedPlanType", "kitchenGarden");
      localStorage.setItem("selectedKitchenGardenPlan", JSON.stringify(selectedPlanData));
      localStorage.setItem("priceData", JSON.stringify(priceData));
    }

    if (!token) {
      ToastMessage.Error("Please login to continue");
      localStorage.setItem("previousUrl", "/checkout");
      // Redirect to login page
      router.push("/login");
      return;
    }

    router.push("/checkout");
  };

  return (
    <section class="plansSection subsplans py-50">
      <div class="container">
        <h2 class="text-center primary-color fw-bold">
          {cmsData?.planTitle}
        </h2>
        <div className="text-center ">
          <p class=" primary-color fw-bold mb-50 w-md-50 mx-auto">
            {cmsData?.planDescription}
          </p>

        </div>

        <div class="row">
          <div class="col-lg-4">
            <ul
              class="nav nav-tabs justify-content-start gap-3 border-0 row"
              id="planTabs"
              role="tablist"
            >
              {subscriptionData.map((item, index) => {
                return (
                  <li
                    class="nav-item col-12"
                    role="presentation"
                    onClick={() => {
                      setSelectedPlanData(item);
                    }}
                    key={index}
                  >
                    <button
                      className={
                        index == 0
                          ? "nav-link tab-box active"
                          : "nav-link tab-box"
                      }
                      id={"tab_" + index}
                      data-bs-toggle="tab"
                      data-bs-target={"#veg_" + index}
                      type="button"
                      role="tab"
                    >
                      <div class="d-flex align-items-center justify-content-between">
                        <div>

                          <div className="fw-medium">{item.name}</div>
                          <span className="fs-12 Lh-12">
                            {item.description}
                          </span>
                        </div>
                        <div>
                          <div class="tab-icon ms-3">
                            <img src={item.icon} alt="" />
                          </div>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
            <img
              src={cmsData?.planBanner}
              class="img-fluid rounded w-100 mt-3"
              alt="Vegetable Box"
            />
          </div>

          <div class="col-lg-8">
            <div class="tab-content h-100">
              <div
                class="boxsummtabswr tab-pane fade show active"
                id="vegtab"
                role="tabpanel"
              >
                <div class="row h-100">
                  <div class="col-md-6 mb-3 mb-lg-0 h-100">
                    <div class="box primary-color mt-4 mt-lg-0 px-3 br-15 h-100 d-flex justify-content-between flex-column">
                      <div>
                        <div class="plansubsBorderB text-center">
                          <div class="maxw-280 mx-auto">
                            <h4 class="subscription-title fw-medium fs-28">
                              Grow Bags Setup
                            </h4>
                            <p class="Lh-20">
                              Choose your size and we’ll help set it up from
                              scratch.
                            </p>
                          </div>
                        </div>
                        {selectedPlanData.category == 'Grow Bags' ?
                          <div class="px-1 pb-2 mb-3 plansubsBorderB">
                            <ul
                              class="nav nav-tabs planssummeryTabs tab-custom mb-2"
                              id="myTab"
                              role="tablist"
                            >
                              <li class="nav-item" role="presentation">
                                <button
                                  className={`nav-link ${activeTab == "Quantity" ? "active" : ""
                                    }`}
                                  onClick={() => {
                                    setActiveTab("Quantity");
                                  }}
                                  data-bs-toggle="tab"
                                  data-bs-target="#Quantity"
                                  type="button"
                                  role="tab"
                                >
                                  Quantity
                                </button>
                              </li>
                              <li class="nav-item" role="presentation">
                                <button
                                  className={`nav-link ${activeTab == "Service" ? "active" : ""
                                    }`}
                                  onClick={() => {
                                    setActiveTab("Service");
                                    setSelectedTimingId("");
                                    setPriceData("");
                                  }}
                                  data-bs-toggle="tab"
                                  data-bs-target="#Service"
                                  type="button"
                                  role="tab"
                                >
                                  Service
                                </button>
                              </li>
                              <li class="nav-item" role="presentation">
                                <button
                                  className={`nav-link ${activeTab == "Timings" ? "active" : ""
                                    }`}
                                  onClick={() => {
                                    setActiveTab("Timings");
                                  }}
                                  data-bs-toggle="tab"
                                  data-bs-target="#Timings"
                                  type="button"
                                  role="tab"
                                >
                                  Schedule
                                </button>
                              </li>
                            </ul>
                          </div>
                          :

                          <div class="px-1 pb-2 mb-3 plansubsBorderB">
                            <ul
                              class="nav nav-tabs planssummeryTabs tab-custom mb-2"
                              id="myTab"
                              role="tablist"
                            >
                              <li class="nav-item" role="presentation">
                                <button
                                  className={`nav-link ${activeTab == "Area" ? "active" : ""
                                    }`}
                                  onClick={() => {
                                    setActiveTab("Area");
                                  }}
                                  data-bs-toggle="tab"
                                  data-bs-target="#Area"
                                  type="button"
                                  role="tab"
                                >
                                  Area
                                </button>
                              </li>

                            </ul>
                          </div>
                        }
                        {selectedPlanData.category == 'Grow Bags' ?
                          <div class="tab-content" id="myTabContent">
                            <div
                              class={`tab-pane fade  ${activeTab == "Quantity" ? "show active" : ""
                                }`}
                              id="Quantity"
                              role="tabpanel"
                            >
                              <div class="d-grid gap-1">
                                {(() => {
                                  // Get unique quantities
                                  const uniqueQuantities = [
                                    ...new Map(
                                      selectedPlanData?.prices?.map((item) => [
                                        item.quantity.name,
                                        item,
                                      ])
                                    ).values(),
                                  ];

                                  // Sort them by extracting numbers
                                  return uniqueQuantities.sort((a, b) => {
                                    // Extract numbers from quantity names for sorting
                                    const getNumber = (name) => {
                                      console.log('Quantity name:', name); // Debug log
                                      const match = name?.toString().match(/\d+/);
                                      const number = match ? parseInt(match[0]) : 0;
                                      console.log('Extracted number:', number); // Debug log
                                      return number;
                                    };

                                    const numberA = getNumber(a?.quantity?.name);
                                    const numberB = getNumber(b?.quantity?.name);

                                    return numberA - numberB; // Sort in ascending order
                                  });
                                })().map((item, index) => {
                                  return (
                                    <div
                                      class="custom-box d-flex justify-content-between align-items-center"
                                      onClick={() => {
                                        handleQuantitySelect(item?.quantity?.id);
                                      }}
                                      key={index}
                                    >
                                      <div class="form-check">
                                        <input
                                          class="form-check-input"
                                          type="radio"
                                          name="category"
                                          checked={
                                            item?.quantity?.id === selectedQuantity
                                          }
                                          id={"Quantity" + index}
                                        />
                                        <label
                                          class="form-check-label"
                                          for={"Quantity" + index}
                                        >
                                          {item?.quantity?.name}
                                        </label>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            <div
                              class={`tab-pane fade  ${activeTab == "Service" ? "show active" : ""
                                }`}
                              id="Service"
                              role="tabpanel"
                            >
                              <div class="d-grid gap-1">
                                {[
                                  ...new Map(
                                    ServiceData?.map((item) => [
                                      item.service.name,
                                      item,
                                    ])
                                  ).values(),
                                ].map((item, index) => {
                                  return (
                                    <div
                                      class="custom-box d-flex justify-content-between align-items-center"
                                      onClick={() => {
                                        setSelectedServiceId(item.service?.id);
                                        // Auto-navigate to Timings tab
                                        setTimeout(() => {
                                          setActiveTab("Timings");
                                        }, 300);
                                      }}
                                      key={index}
                                    >
                                      <div class="form-check">
                                        <input
                                          class="form-check-input"
                                          type="radio"
                                          name="service"
                                          checked={
                                            item?.service?.id ===
                                            selectedServiceId
                                          }
                                          id={"service" + index}
                                        />
                                        <label
                                          class="form-check-label"
                                          for={"service" + index}
                                        >
                                          {item?.service?.name}
                                        </label>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                            <div
                              class={`tab-pane fade  ${activeTab == "Timings" ? "show active" : ""
                                }`}
                              id="Timings"
                              role="tabpanel"
                            >
                              <div class="d-grid gap-1">
                                {[
                                  ...new Map(
                                    ServiceData?.map((item) => [
                                      item.timing.name,
                                      item,
                                    ])
                                  ).values(),
                                ].map((item, index) => {
                                  return (
                                    <div
                                      class="custom-box d-flex justify-content-between align-items-center"
                                      onClick={() => {
                                        setSelectedTimingId(item.timing?.id);

                                        setPriceData(item);
                                      }}
                                      key={index}
                                    >
                                      <div class="form-check">
                                        <input
                                          class="form-check-input"
                                          type="radio"
                                          name="timing"
                                          checked={
                                            item?.timing?.id === selectedTimingId
                                          }
                                          id={"timing" + index}
                                        />
                                        <label
                                          class="form-check-label"
                                          for={"timing" + index}
                                        >
                                          {item?.timing?.name}
                                        </label>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                          :

                          <div class="tab-content" id="myTabContent">
                            <div
                              class={`tab-pane fade show active`}
                              id="Area"
                              role="tabpanel"
                            >
                              <div class="d-grid gap-1">
                                {[
                                  ...new Map(
                                    selectedPlanData?.prices?.map((item) => [
                                      item.area.name,
                                      item,
                                    ])
                                  ).values(),
                                ].map((item, index) => {
                                  return (
                                    <div
                                      class="custom-box d-flex justify-content-between align-items-center"
                                      onClick={() => {
                                        setSelectedAreaId(item?.area?.id);
                                        setPriceData(item);
                                      }}
                                      key={index}
                                    >
                                      <div class="form-check">
                                        <input
                                          class="form-check-input"
                                          type="radio"
                                          name="category"
                                          checked={
                                            item?.area?.id ===
                                            selectedAreaId
                                          }
                                          id={"Area" + index}
                                        />
                                        <label
                                          class="form-check-label"
                                          for={"Area" + index}
                                        >
                                          {item?.area?.name}
                                        </label>
                                      </div>
                                    </div>
                                  )
                                })}
                              </div>
                            </div>
                          </div>
                        }
                      </div>

                      {selectedPlanData.category == 'Grow Bags' ?
                        <div class="text-center mt-5">
                          <p class="fw-medium pagination-text">
                            {activeTab === "Quantity" ? "1 / 3" : activeTab === "Service" ? "2 / 3" : "3 / 3"}
                          </p>
                          <div class="d-flex justify-content-center gap-3">
                            <button
                              class={`subscribe-btn back-btn${activeTab === "Quantity" ? " d-none" : ""}`}
                              onClick={() => {
                                if (activeTab === "Service") setActiveTab("Quantity");
                                else if (activeTab === "Timings") setActiveTab("Service");
                              }}
                            >
                              ← Back
                            </button>
                            <button
                              class={`subscribe-btn next-btn${activeTab === "Timings" ? " d-none" : ""}`}
                              onClick={() => {
                                if (activeTab === "Quantity") setActiveTab("Service");
                                else if (activeTab === "Service") setActiveTab("Timings");
                              }}
                            >
                              Next →
                            </button>
                          </div>
                        </div>
                        :
                        <div></div>
                        // <button
                        //   class={`subscribe-btn next-btn`}
                        // >
                        //   Next →
                        // </button>
                      }

                    </div>
                  </div>
                  <div class="col-md-6 mb-3 mb-lg-0 h-100">
                    <div class="box primary-color mt-4 mt-lg-0 px-3 br-15 h-100 d-flex justify-content-between flex-column">
                      <div>
                        <div class="plansubsBorderB text-center">
                          <div class="maxw-280 mx-auto">
                            <h4 class="subscription-title fw-medium fs-28">
                              {cmsData?.boxSummaryTitle}
                            </h4>
                            <p class="Lh-20">
                              {cmsData?.boxSummaryDescription}
                            </p>
                          </div>
                        </div>
                        {priceData?.inclusions || priceData?.serviceInformation ?
                          <div class="benifites pt-3 px-1 plansubsBorderB">
                            {priceData?.inclusions ?
                              <div class="">
                                <strong>Material Included:</strong>
                                <div className="d-flex " dangerouslySetInnerHTML={{ __html: priceData?.inclusions }}>

                                </div>
                              </div>
                              : ""}
                            {priceData?.serviceInformation ?
                              <div class="">
                                <strong>Service Information</strong>
                                <div dangerouslySetInnerHTML={{ __html: priceData?.serviceInformation }}>

                                </div>
                              </div>
                              : ""}
                          </div>
                          : ""}
                        {priceData?.productInformation ?
                          <div class="benifites pt-3 px-1 plansubsBorderB">
                            <div dangerouslySetInnerHTML={{ __html: priceData?.productInformation }}>

                            </div>
                          </div>
                          : ""}
                      </div>
                      <div class="price_button mt-4 px-1">
                        <span class="fs-20 fw-medium mb-4 d-inline-block">
                          Selected Plan Details:
                        </span>
                        {priceData?.quantity ?
                          <div className="d-flex justify-content-between">
                            <div>{priceData?.quantity?.name}</div>
                            <div>
                              <strong className="fs-24">₹ {parseInt(priceData?.quantityAmount)}</strong>
                            </div>
                          </div>
                          : ""}

                        {priceData?.service && priceData?.timing ?
                          <div className="d-flex justify-content-between">
                            <div>{priceData?.timing?.name} Service</div>
                            <div>
                              {" "}
                              <strong className="fs-24">₹ {parseInt(priceData?.serviceAmount) + parseInt(priceData?.timingAmount)}</strong>
                            </div>
                          </div>
                          : ""}

                        <div className="d-flex justify-content-between">
                          <div>Total</div>
                          <div>
                            <strong className="fs-24">₹ {priceData?.amount ? parseInt(priceData?.amount) : 0}</strong>
                          </div>
                        </div>

                        <button
                          onClick={handleCheckout}
                          className="subscribe-btn mt-4"
                        >
                          {token ? "Checkout" : "Login & Checkout"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
