"use client";
import Link from "next/link";
import React from "react";

export default function SubscriptionPlans({ cmsData }) {
  return (
    <section class="plansSection py-100">
      <div class="container">
        <h2 class="text-center primary-color fw-bold">
          {cmsData ? cmsData?.productTitle : "Our Product"}
        </h2>
        <p class="text-center primary-color">
          {cmsData
            ? cmsData?.productDescription
            : "Choose The Perfect Plan For Fresh, Sustainable Produce Delivered Right To Your Door."}
        </p>

        <ul
          class="row nav nav-tabs my-4 border-0 row-gap-2"
          id="planTabs"
          role="tablist"
        >
          <li class="col-lg-4 col-md-6 nav-item" role="presentation">
            <button
              class="nav-link tab-box active"
              id="veg-tab"
              data-bs-toggle="tab"
              data-bs-target="#veg"
              type="button"
              role="tab"
            >
              <div class="d-flex align-items-center justify-content-between">
                <div>
                  <div class="price">Soil-to-Fork</div>
                  <span class="fs-16 Lh-20">Farm-fresh produce delivered</span>
                </div>
                <div>
                   <div class="tab-icon ms-3">
                  <img src="assets/images/weekly-plan.svg" />
                </div>
                </div>
              </div>
            </button>
          </li>
          <li class="col-lg-4 col-md-6 nav-item" role="presentation">
            <button
              class="nav-link tab-box"
              id="family-tab"
              data-bs-toggle="tab"
              data-bs-target="#family"
              type="button"
              role="tab"
            >
              <div class="d-flex align-items-center justify-content-between">
                <div>
                  <div class="price">Kitchen Gardens</div>
                  <span class="fs-16 Lh-20">Grow your own food</span>
                </div>
               <div>
                 <div class="tab-icon ms-3">
                  <img src="assets/images/seasonal-plan.svg" />
                </div>
               </div>
              </div>
            </button>
          </li>
          <li class="col-lg-4 col-md-6 nav-item" role="presentation">
            <button
              class="nav-link tab-box"
              id="fruit-tab"
              data-bs-toggle="tab"
              data-bs-target="#fruit"
              type="button"
              role="tab"
            >
              <div class="d-flex align-items-center justify-content-between">
                <div>
                  <div class="price">Parivartan on Plate</div>
                  <span class="fs-16 Lh-20">Join the movement</span>
                </div>
                <div>
                   <div class="tab-icon ms-3">
                  <img src="assets/images/complete-plan.svg" />
                </div>
                </div>
              </div>
            </button>
          </li>
        </ul>

        <div class="tab-content" id="planTabsContent">
          <div class="tab-pane fade show active" id="veg" role="tabpanel">
            <div class="card p-4">
              <div class="row align-items-center">
                <div class="col-lg-6">
                  <img
                    src="assets/images/home/F2F.png"
                    class="img-fluid rounded w-100"
                    alt="Vegetable Box"
                  />
                </div>
                <div class="col-lg-6 primary-color mt-4 mt-lg-0 text-lg-left text-center">
                  <h4 class="subscription-title fw-medium fs-24">
                    Soil to Fork
                  </h4>
                  <p>
                    Farm-fresh, chemical-free, delivered to your door for a
                    healthier you on bi-weekly basis.
                  </p>
                  <div class="price_button mb-3 mt-4 d-flex justify-content-between"></div>
                  <strong className="">What’s Included</strong>
                  <div class="row benifites">
                    <div class="col-md-6 text-start">
                      <strong>Weekly or bi-weekly delivery of:</strong>
                      <ul class="ps-3">
                        <li>Vegetables freshly-harvested</li>
                        <li>One-time experience box</li>
                        <li>
                          All grown without chemicals, pesticides, or artificial
                          fertilizers
                        </li>
                        <li>
                          Farm traceability: Know where your food comes from
                        </li>
                        <li>Flexible plans with pause option</li>
                      </ul>
                    </div>
                    <div class="col-md-6 text-start">
                      <strong>Delivery Information</strong>
                      <ul class="ps-3">
                        <li>Currently available in Gurgaon, expanding soon</li>
                        <li>Customizable quantity as per family size</li>
                        <li>Option to choose veg-only or mixed packs</li>
                        <li>
                          Direct support from our customer care for preferences
                          and delivery coordination
                        </li>
                      </ul>
                    </div>

                    <div class="col-12 text-start">
                      {/* <button class="subscribe-btn mt-4">Explore Plans</button> */}
                      <Link
                        href="/form-to-fork"
                        className="subscribe-btn mt-4"
                      >
                        Explore Plans
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="tab-pane fade" id="family" role="tabpanel">
            <div class="card p-4">
              <div class="row align-items-center">
                <div class="col-lg-6">
                  <img
                    src="assets/images/home/KG.png"
                    class="img-fluid rounded w-100"
                    alt="Vegetable Box"
                  />
                </div>
                <div class="col-lg-6 primary-color mt-4 mt-lg-0 text-lg-left text-center">
                  <h4 class="subscription-title fw-medium fs-28">
                    Kitchen Garden
                  </h4>
                  <p>
                    Turn your home into a mini farm—we handle the setup, you
                    enjoy the harvest.
                  </p>
                  <div class="price_button mb-3 mt-4 d-flex justify-content-between"></div>
                  <strong>What’s Included</strong>
                  <p>
                    Free site assessment of your balcony, terrace, or backyard
                  </p>
                  <div class="row benifites">
                    <div class="col-md-6 text-start">
                      <strong>Customized garden setup including:</strong>
                      <ul class="ps-3">
                        <li>Grow Bags</li>
                        <li>Certified organic soil & compost</li>
                        <li>Seasonal saplings and seeds</li>
                        <li>
                          Periodic maintenance, composting setup, seasonal
                          replanting
                        </li>
                      </ul>
                      <p>Beginner-friendly care guide and growth planner</p>
                    </div>
                    <div class="col-md-6 text-start">
                      <strong>Delivery Information</strong>
                      <ul class="ps-3">
                        <li>Minimum Space Required: 250 sq.ft.</li>
                        <li>Minimum Grow Bags Needed: 30 bags</li>
                      </ul>
                      <p>
                        Great for families, schools, and eco-conscious offices
                      </p>
                      <p>
                        Helps reduce dependency on outside food, and reconnects
                        you with nature
                      </p>
                    </div>
                    <div class="col-12 text-start">
                      {/* <button class="subscribe-btn mt-4">Explore Plans</button> */}
                       <Link
                        href="/kitchen-garden"
                        className="subscribe-btn mt-4"
                      >
                        Explore Plans
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="tab-pane fade" id="fruit" role="tabpanel">
            <div class="card p-4">
              <div class="row align-items-center">
                <div class="col-lg-6">
                  <img
                    src="assets/images/home/Parivartan.png"
                    class="img-fluid rounded w-100"
                    alt="Vegetable Box"
                  />
                </div>
                <div class="col-lg-6 primary-color mt-4 mt-lg-0 text-lg-left text-center">
                  <h4 class="subscription-title fw-medium fs-28">
                    Parivartan on Plate
                  </h4>
                  <p>
                    Experience the purity of our farm harvest with a limited
                    trial.
                  </p>
                  <div class="price_button mb-3 mt-4 d-flex justify-content-between"></div>
                  <div class="row benifites">
                    <div class="col-md-6 text-start">
                      <strong>What’s Included</strong>
                      <ul class="ps-3">
                        <li>
                          A curated selection of seasonal vegetables grown using
                          100% natural methods
                        </li>
                        <li>Delivered fresh from our certified farm belts</li>
                        <li>
                          One-time experience box – no subscription needed
                        </li>
                        <li>
                          Detailed info on source farms and natural practices
                          used
                        </li>
                      </ul>
                    </div>
                    <div class="col-md-6 text-start">
                      <strong>Delivery Information</strong>
                      <ul class="ps-3">
                        <li>Limited to select urban delivery zones</li>
                        <li>
                          Ideal for first-timers curious about natural vs.
                          organic
                        </li>
                        <li>
                          Pack weight and items may vary based on seasonality
                        </li>
                        <li>
                          Option to upgrade to a full subscription for choice of
                          produce
                        </li>
                      </ul>
                    </div>

                    <div class="col-12 text-start">
                      {/* <button class="subscribe-btn mt-4">Get Started</button> */}
                       <Link
                        href="/parivartan"
                        className="subscribe-btn mt-4"
                      >
                        Get Started
                      </Link>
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
