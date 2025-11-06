"use client";

import React, { useEffect, useState } from "react";
import { FatechApi } from "../API/FatechApi";
import { Endpoints } from "../API/Endpoints";
import ToastMessage from "../Utils/ToastMessage";
import Counter from "../component/counter/page";
import HumbugerMenu from "../component/humbugerMenu/page";
import Testimonial from "../component/testimonial/page";
import Faq from "../component/Faq/page";
import Footer from "../layouts/Footer/page";
import Header from "../layouts/Header/page";
import { useRouter } from "next/navigation";
import Gellery from "../component/gellery/page";
export default function FormToFork() {
  const [subscriptionData, setSubscriptionData] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [activeTab, setActiveTab] = useState("family");
  const [durationData, setDurationData] = useState([]);
  const [selectedDurationData, setSelectedDurationData] = useState("");
  const [selectedFamilySize, setSelectedFamilySize] = useState("");
  const [selectedDurationId, setSelectedDurationId] = useState("");
  const router = useRouter();
  var token = null;
  var stored = null;
  if (typeof window !== "undefined" && window.localStorage) {
    token = localStorage.getItem("token");
    stored = localStorage.getItem("selectedSubscriptionPlan");
  }

  useEffect(() => {
    if (stored) {
      setSelectedPlan(JSON.parse(stored));
    }
    handleGetData();
  }, [stored]);

  const handleGetData = async () => {
    try {
      let resp = await FatechApi(Endpoints.subscription);
      if (resp && resp.status == true) {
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
  const hnadleSelectedPlan = (item) => {
    setSelectedPlan(item);
    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.setItem("selectedSubscriptionPlan", JSON.stringify(item));
    }
  };
  const handleSelectDuration = (item) => {
    setSelectedDurationData(item);
    setSelectedDurationId(item.id);
    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.setItem("selectedDurationPlan", JSON.stringify(item));
    }
  };
  const handleFamilySizeSelect = (familySizeName) => {
    const filteredDurations = selectedPlan?.prices.filter(
      (p) => p.family_size?.name === familySizeName
    );
    setSelectedFamilySize(familySizeName);
    setDurationData(filteredDurations);

    // Automatically switch to duration tab after selection
    setTimeout(() => {
      setActiveTab("duration");
    }, 300);
  };

  const handleCheckout = async () => {
    if (!selectedFamilySize) {
      ToastMessage.Error("Please select the Family Size");
      return;
    }
    if (!selectedDurationId) {
      ToastMessage.Error("Please select the duration");
      return;
    }
    if (!token) {
      ToastMessage.Error("Please login to continue");
      localStorage.setItem("previousUrl", "/checkout");
      // Redirect to login page
      router.push("/login");
      return;
    }
    localStorage.setItem("selectedPlanType", "formtofork");
    router.push("/checkout");
  };
  return (
    <>
      <Header />
      <main className="subscriptionPage">
        <section className="checkoutherosection">
          <div className="container">
            <h1 className="text-center text-white">Soil to Fork</h1>
            <p className="maxw-710 mx-auto text-white text-center">
              Farm-fresh, chemical-free, delivered to your door-step for a healthier you
            </p>
          </div>
        </section>

        <section className="IFTSection subscribeIFT">
          <div className="container">
            <div className="row">
              <div className="col-12 text-center mb-md-5 mb-2">
                <h2>Soil-To-Fork: How it works</h2>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-4 col-md-6 text-center mb-lg-0 mb-4">
                <div className="contentBox">
                  <div className="iconWr mb-3">
                    <span>1</span>
                  </div>
                  <div className="box-title fw-medium mb-1">
                    Choose your Basket
                  </div>
                  <p className="fs-14 Lh-20">
                    Pick a subscription basket that fits your family’s
                    needs—vegetables, grains, or a mix.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 text-center mb-lg-0 mb-4">
                <div className="contentBox">
                  <div className="iconWr mb-3">
                    <span>2</span>
                  </div>
                  <div className="box-title fw-medium mb-1">
                    Customize Weekly Produce
                  </div>
                  <p className="fs-14 Lh-20">
                    Select what you want for each delivery from our seasonal,
                    naturally-grown produce list.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 text-center mb-lg-0 mb-4">
                <div className="contentBox">
                  <div className="iconWr mb-3">
                    <span>3</span>
                  </div>
                  <div className="box-title fw-medium mb-1">
                    Get it fresh, Bi-Weekly
                  </div>
                  <p className="fs-14 Lh-20">
                    Receive farm-fresh, chemical-free produce at your doorstep
                    harvested just in time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="plansSection subsplans pt-5">
          <div className="container">
            <h2 className="text-center primary-color fw-bold mb-md-5 mb-3 ">
              Choose your plan
            </h2>

            <div className="row">
              <div className="col-lg-4">
                <ul
                  className="nav nav-tabs justify-content-start gap-3 border-0"
                  id="planTabs"
                  role="tablist"
                >
                  {subscriptionData.map((item, index) => {
                    return (
                      <li className="nav-item" role="presentation" key={index}>
                        <button
                          className={`nav-link tab-box ${item.id == (selectedPlan?.id || subscriptionData[0]?.id) ? "active" : ""
                            }`}
                          id={"tab_" + index}
                          data-bs-toggle="tab"
                          data-bs-target={"#veg_" + index}
                          type="button"
                          role="tab"
                          onClick={() => hnadleSelectedPlan(item)}
                        >
                          <div className="d-flex align-items-center justify-content-between">
                            <div>
                              {/* <div className="price">
                                ₹ {item.prices[0]?.amount}
                                <span className="">
                                  /{item.prices[0]?.duration?.name}
                                </span>
                              </div> */}
                              <div className="fw-medium fs-24 mb-2">
                                {item.name}
                              </div>
                              <span className="fs-12 Lh-12">
                                {item.description}
                              </span>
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
                <img
                  src="assets/images/home/plan.png"
                  className="img-fluid rounded w-100 mt-3"
                  alt="Vegetable Box"
                />
              </div>

              <div className="col-lg-8">
                <div className="tab-content h-100">
                  <div
                    className="boxsummtabswr tab-pane fade show active"
                    id="vegtab"
                    role="tabpanel"
                  >
                    <div className="row h-100">
                      <div className="col-md-6 mb-3 mb-lg-0 h-100">
                        <div className="box primary-color mt-4 mt-lg-0 px-3 br-15 h-100 d-flex justify-content-between flex-column">
                          <div>
                            <div className="plansubsBorderB text-center">
                              <div className="maxw-280 mx-auto">
                                <h4 className="subscription-title fw-medium fs-28">
                                  Your Box Summary
                                </h4>
                                <p className="Lh-20">
                                  A handpicked selection tailored to your needs!
                                </p>
                              </div>
                            </div>
                            <div className="px-1 pb-2 mb-3 plansubsBorderB">
                              <ul
                                className="nav nav-tabs planssummeryTabs tab-custom mb-2"
                                id="myTab"
                                role="tablist"
                              >
                                <li className="nav-item" role="presentation">
                                  <button
                                    className={`nav-link ${activeTab == "family" ? "active" : ""
                                      }`}
                                    onClick={() => {
                                      setActiveTab("family");
                                    }}
                                    id="family-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#family"
                                    type="button"
                                    role="tab"
                                  >
                                    Family Size
                                  </button>
                                </li>
                                <li className="nav-item" role="presentation">
                                  <button
                                    className={`nav-link ${activeTab == "duration" ? "active" : ""
                                      }`}
                                    id="duration-tab"
                                    onClick={() => {
                                      setActiveTab("duration");
                                    }}
                                    data-bs-toggle="tab"
                                    data-bs-target="#duration"
                                    type="button"
                                    role="tab"
                                  >
                                    Duration
                                  </button>
                                </li>
                              </ul>
                            </div>
                            <div className="tab-content" id="myTabContent">
                              <div
                                className={`tab-pane fade  ${activeTab == "family" ? "show active" : ""
                                  }`}
                                id="family"
                                role="tabpanel"
                              >
                                <div className="d-grid gap-1">
                                  {(() => {
                                    // Get unique family sizes
                                    const uniqueFamilySizes = [
                                      ...new Map(
                                        (selectedPlan || subscriptionData[0])?.prices?.map((item) => [
                                          item?.family_size?.name,
                                          item,
                                        ])
                                      ).values(),
                                    ];

                                    
                                    return uniqueFamilySizes.sort((a, b) => {
                                      const getNumber = (name) => {
                                        console.log('Family size name:', name); 
                                        const match = name?.toString().match(/\d+/);
                                        const number = match ? parseInt(match[0]) : 0;
                                        console.log('Extracted number:', number); 
                                        return number;
                                      };
                                      const numberA = getNumber(a?.family_size?.name);
                                      const numberB = getNumber(b?.family_size?.name);
                                      return numberA - numberB; 
                                    });
                                  })()
                                    .map((item, index) => {
                                      return (
                                        <div
                                          className="custom-box d-flex justify-content-between align-items-center"
                                          onClick={() => {
                                            handleFamilySizeSelect(
                                              item?.family_size?.name
                                            );
                                          }}
                                          key={index}
                                        >
                                          <div className="form-check">
                                            <input
                                              className="form-check-input"
                                              type="radio"
                                              name="family"
                                              checked={
                                                item?.family_size?.name ===
                                                selectedFamilySize
                                              }
                                              id={"family" + index}
                                            />
                                            <label
                                              className="form-check-label"
                                              htmlFor={"family" + index}
                                            >
                                              {item?.family_size?.name}
                                            </label>
                                          </div>
                                          {/* <span className="popular-badge">Save 10%</span> */}
                                        </div>
                                      );
                                    })}
                                  <img
                                    src="assets/images/family.jpg"
                                    className="img-fluid rounded w-100 mt-3"
                                    alt="Vegetable Box"
                                  />
                                </div>
                              </div>

                              <div
                                className={`tab-pane fade  ${activeTab == "duration" ? "show active" : ""
                                  }`}
                                id="duration"
                                role="tabpanel"
                              >
                                <div className="d-grid gap-1">
                                  {durationData?.map((item, index) => {
                                    return (
                                      <div
                                        className="custom-box d-flex justify-content-between align-items-center"
                                        onClick={() => {
                                          handleSelectDuration(item);
                                        }}
                                        key={index}
                                      >
                                        <div className="form-check">
                                          <input
                                            className="form-check-input"
                                            type="radio"
                                            name="duration"
                                            checked={
                                              item?.id === selectedDurationId
                                            }
                                            id={"duration" + index}
                                          />
                                          <label
                                            className="form-check-label"
                                            for={"duration" + index}
                                          >
                                            {item?.duration?.name}
                                          </label>
                                        </div>
                                        {/* <span className="popular-badge">Save 10%</span> */}
                                      </div>
                                    );
                                  })}
                                  <img
                                    src="assets/images/home/plan.png"
                                    className="img-fluid rounded w-100 mt-3"
                                    alt="Vegetable Box"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="text-center mt-5">
                            <p className="fw-medium pagination-text">
                              {activeTab !== "family" ? "2 / 2" : "1 / 2"}
                            </p>

                            <div className="d-flex justify-content-center gap-3">
                              {/* Show "Back" button conditionally if not on first step */}
                              <button
                                className="subscribe-btn back-btn"
                                style={{
                                  display:
                                    activeTab !== "family"
                                      ? "inline-block"
                                      : "none",
                                }}
                                onClick={() => setActiveTab("family")}
                              >
                                ← Back
                              </button>

                              <button
                                className="subscribe-btn next-btn"
                                style={{
                                  display:
                                    activeTab !== "duration"
                                      ? "inline-block"
                                      : "none",
                                }}
                                onClick={() => setActiveTab("duration")}
                              >
                                Next →
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6 mb-3 mb-lg-0 h-100">
                        <div className="box primary-color mt-4 mt-lg-0 px-3 br-15 h-100 d-flex justify-content-between flex-column">
                          <div>
                            <div className="plansubsBorderB text-center">
                              <div className="maxw-280 mx-auto">
                                <h4 className="subscription-title fw-medium fs-28">
                                  Your Box Summary
                                </h4>
                                <p className="Lh-20">
                                  A handpicked selection tailored to your needs!
                                </p>
                              </div>
                            </div>
                            <div className="benifites pt-3 px-1 plansubsBorderB">
                              <div className="">
                                <strong>What's Included</strong>
                                {selectedDurationData ? (
                                  <ul className="ps-3">
                                    {selectedDurationData?.subscription_inclusions?.map(
                                      (includeitem, includeindex) => {
                                        return (
                                          <li key={includeindex}>
                                            {includeitem.name} -{" "}
                                            {includeitem.qty}
                                          </li>
                                        );
                                      }
                                    )}
                                  </ul>
                                ) : (
                                  <ul className="ps-3">
                                    {(selectedPlan || subscriptionData[0])?.prices?.length > 0 &&
                                      (selectedPlan || subscriptionData[0])?.prices[0]?.subscription_inclusions?.map(
                                        (includeitem, includeindex) => {
                                          return (
                                            <li key={includeindex}>
                                              {includeitem.name} -{" "}
                                              {includeitem.qty}
                                            </li>
                                          );
                                        }
                                      )}
                                  </ul>
                                )}
                              </div>
                              <div className="">
                                <strong>Delivery Information</strong>
                                <ul className="ps-3">
                                  {/* <li>Free delivery above ₹1000</li> */}
                                  <li>Scheduled delivery</li>
                                  <li>Eco-friendly packaging</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                          <div className="price_button mt-4 px-1">
                            <span className="fs-20 fw-medium mb-4 d-inline-block">
                              Selected Plan Details:
                            </span>
                            <h5>{(selectedPlan || subscriptionData[0])?.name}</h5>
                            <p>{(selectedPlan || subscriptionData[0])?.description}</p>
                            <h5 className="price">
                              ₹{" "}
                              {selectedDurationData
                                ? Math.round(selectedDurationData?.amount)
                                : (selectedPlan || subscriptionData[0])?.prices?.length > 0 &&
                                Math.round((selectedPlan || subscriptionData[0])?.prices[0]?.amount)}
                              {/* /
                              <span className="fs-14">
                                {selectedDurationData
                                  ? selectedDurationData?.duration?.name
                                  : (selectedPlan || subscriptionData[0])?.prices?.length > 0 &&
                                    (selectedPlan || subscriptionData[0])?.prices[0]?.duration?.name}
                              </span> */}
                            </h5>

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

        <Faq pageType={"farm-to-fork"} />
        {/* <section className="faqSection py-50">
          <div className="container container-custom">
            <div className="row">
              <div className="col-12">
                <h2 className="text-center">FAQs</h2>
              </div>
              <div className="col-12">
                <div className="accordion" id="accordionExample">
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button justify-content-between"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <span className="fs-18 color-dark-blue Lexend-font fw-normal">
                          A. About Your Subscription
                        </span>
                        <i className="ms-2 fa-solid fa-arrow-right-long color-active"></i>
                      </button>
                    </h2>
                    <div
                      id="collapseOne"
                      className="accordion-collapse collapse show"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <ul>
                          <li className="list-group-item mb-2">
                            <strong>
                              1. What will I receive in my subscription box?
                            </strong>
                            <br />
                            Each delivery brings you a thoughtfully curated
                            selection of fresh, seasonal vegetables along with
                            essential dry groceries—designed to meet up to 80 %
                            of your everyday kitchen needs.
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>
                              2. How is the basket mix selected each week?
                            </strong>
                            <br />
                            We share a preview of the weekly selection in
                            advance. You'll have the opportunity to review and
                            personalize your basket based on your tastes and
                            preferences.
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>
                              3. Can I choose specific items or customize my
                              box?
                            </strong>
                            <br />
                            Absolutely. Each week, you'll receive a list of
                            available produce and pantry essentials. You're
                            welcome to swap items and tailor the box to suit
                            your household's needs.
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>
                              4. How is your produce different from store-bought
                              options?
                            </strong>
                            <br />
                            Our produce is harvested fresh and grown naturally
                            using Nafed-certified organic inputs. We do not use
                            chemical treatments or cold storage. Everything is
                            delivered directly from the farm to your
                            doorstep—ensuring flavor, nutrition, and
                            authenticity with every bite.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button justify-content-between collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseTwo"
                        aria-expanded="false"
                        aria-controls="collapseTwo"
                      >
                        <span className="fs-18 color-dark-blue Lexend-font fw-normal">
                          B. Subscription Plans & Payments
                        </span>
                        <i className="ms-2 fa-solid fa-arrow-right-long color-active"></i>
                      </button>
                    </h2>
                    <div
                      id="collapseTwo"
                      className="accordion-collapse collapse"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <ul className="">
                          <li className="list-group-item mb-2">
                            <strong>
                              1. What subscription plans are available?
                            </strong>
                            <br />
                            We offer flexible subscription plans designed around
                            your lifestyle:
                            <br />
                            • Monthly Plan – 8 deliveries (twice weekly)
                            <br />
                            • Quarterly Plan – 24 deliveries across 3 months
                            <br />
                            • Half-Yearly Plan – 48 deliveries over 6 months
                            <br />
                            • Annual Plan – 96 deliveries through the year
                            <br />
                            <br />
                            Each plan comes in two formats:
                            <br />• <em>Full Package</em> – Fresh vegetables +
                            pantry essentials
                            <br />• <em>Veggies Only</em> – Just fresh, seasonal
                            vegetables
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>2. How do I subscribe?</strong>
                            <br />
                            You can subscribe easily through:
                            <br />
                            • Our website or app – select your plan and
                            personalize your box
                            <br />• WhatsApp or a phone call – for guided,
                            one-on-one assistance
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>
                              3. What payment methods are accepted?
                            </strong>
                            <br />
                            We offer a range of convenient payment options:
                            <br />
                            • UPI (Google Pay, PhonePe, Paytm)
                            <br />
                            • Bank Transfers (NEFT/IMPS)
                            <br />
                            • Debit and Credit Cards (where applicable)
                            <br />
                            You may choose the method that works best for you.
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>4. Are there any hidden charges?</strong>
                            <br />
                            Not at all. We believe in full transparency. All
                            charges—including delivery and customizations, if
                            any—are shared upfront. The price you see is exactly
                            what you pay.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button justify-content-between collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseThree"
                        aria-expanded="false"
                        aria-controls="collapseThree"
                      >
                        <span className="fs-18 color-dark-blue Lexend-font fw-normal">
                          C. Delivery, Support & Quality Assurance
                        </span>
                        <i className="ms-2 fa-solid fa-arrow-right-long color-active"></i>
                      </button>
                    </h2>
                    <div
                      id="collapseThree"
                      className="accordion-collapse collapse"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <ul>
                          <li className="list-group-item mb-2">
                            <strong>1. When can I expect my delivery?</strong>
                            <br />
                            Your box will be delivered twice a week as per your
                            chosen plan. A confirmation message with the
                            expected delivery date and time will be sent to you
                            in advance.
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>
                              2. What if my box is delayed or an item is
                              damaged?
                            </strong>
                            <br />
                            While we take great care in timely and safe
                            deliveries, should there be any delay or damage,
                            please reach out to our support team. We will
                            promptly replace the item(s) or offer a fair
                            resolution. Your satisfaction is our priority.
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>
                              3. Can I return or exchange an item?
                            </strong>
                            <br />
                            Given the perishable nature of the products, we
                            currently do not offer returns or exchanges.
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>4. How do I report a concern?</strong>
                            <br />
                            If you experience any issues, please contact us
                            within 24 hours of delivery via WhatsApp, phone, or
                            email. We'll resolve it swiftly and respectfully.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button justify-content-between collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseFour"
                        aria-expanded="false"
                        aria-controls="collapseFour"
                      >
                        <span className="fs-18 color-dark-blue Lexend-font fw-normal">
                          D. Flexibility, Pause & Cancellation
                        </span>
                        <i className="ms-2 fa-solid fa-arrow-right-long color-active"></i>
                      </button>
                    </h2>
                    <div
                      id="collapseFour"
                      className="accordion-collapse collapse"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <ul>
                          <li className="list-group-item mb-2">
                            <strong>1. Can I skip a week if I'm away?</strong>
                            <br />
                            Yes, of course. Life gets busy—and we understand. If
                            you need to skip a delivery, just let us know 48
                            hours in advance and we'll pause your subscription
                            at no extra cost.
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>
                              2. How do I pause or cancel my subscription?
                            </strong>
                            <br />
                            To pause or cancel, simply connect with us through
                            WhatsApp, phone, or email. Please give us a 48-hour
                            notice before your next scheduled delivery. We'll
                            take care of the rest.
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>
                              3. Can I re-subscribe after cancellation?
                            </strong>
                            <br />
                            Certainly. You're welcome to rejoin whenever it
                            suits you, and enjoy the same subscription benefits
                            again.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button justify-content-between collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseFive"
                        aria-expanded="false"
                        aria-controls="collapseFive"
                      >
                        <span className="fs-18 color-dark-blue Lexend-font fw-normal">
                          E. Knowing the Source
                        </span>
                        <i className="ms-2 fa-solid fa-arrow-right-long color-active"></i>
                      </button>
                    </h2>
                    <div
                      id="collapseFive"
                      className="accordion-collapse collapse"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <ul>
                          <li className="list-group-item mb-2">
                            <strong>
                              1. Where is your produce sourced from?
                            </strong>
                            <br />
                            We work directly with a network of trusted local
                            farms. Every item in your basket is grown with care,
                            using natural, sustainable methods aligned with our
                            quality and freshness standards.
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>2. What is Project Parivartan?</strong>
                            <br />
                            Project Parivartan is our social impact initiative
                            that helps farmers shift from chemical-based farming
                            to sustainable, natural practices. This means
                            healthier soil, cleaner produce, and better incomes
                            for farmers—often double what they used to earn. For
                            you, it means fresh, chemical-free food that’s
                            better for your health and the planet.
                          </li>

                          <li className="list-group-item mb-2">
                            <strong>
                              3. Do you reuse or recycle packaging?
                            </strong>
                            <br />
                            Yes, sustainability is close to our heart. Your
                            deliveries arrive in durable wooden boxes, which we
                            collect and reuse for future deliveries—minimizing
                            waste and maximizing care.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-12 text-center">
                {/* <button class="subscribe-btn mt-4 mx-auto">I have another query</button>  */}
        {/*               
              </div>
            </div>
          </div>
        </section> */}

        <Counter pageType="farm-to-fork" />

        <Gellery pageType="farm-to-fork" />

        <Testimonial pageType="farm-to-fork" />
        <HumbugerMenu />
      </main>

      <Footer />
    </>
  );
}
