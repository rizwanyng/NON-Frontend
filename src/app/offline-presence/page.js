"use client";
import React from "react";
import Footer from "../layouts/Footer/page";
import Header from "../layouts/Header/page";
import HumbugerMenu from "../component/humbugerMenu/page";
import Counter from "../component/counter/page";
import Link from "next/link";
export default function OfflinePresence() {
  return (
    <>
    <Header />
    <main class="offline-presence-page">
    <section class="offline-presence-herosection">
      <div class="container">
        <div class="herocontent maxw-710 mx-auto text-center pb-3">
          <h1 class="text-white maxw-650 mx-auto">Offline Presence</h1>
          <p class="text-white pb-3">
            Not just online. We’re rooted in the real world too, come say hello!
          </p>
          {/* <div class="btnwr d-flex gap-3 justify-content-center">
            <a href="" class="btn btnwhite btnSmall Lexend-font btnwhite-bg w-auto px-3 fw-medium">Explore Now!</a>
          </div> */}
        </div>
      </div>
    </section>

    <section class="belowbannerSectionCommon">
      <div class="container">
        <div class="row">
          <div class="col-12 mx-auto fs-24 Lh-29 fw-medium text-center text-capitalize maxw-810">
            At Natural or Nothing, we believe in building real connections — not just with soil, but with people too. You can find us setting up vibrant stalls at local societies, weekend farmers’ markets, and community events across the city. These spaces allow us to engage directly with our customers, share our passion for chemical-free living, and offer a taste of our naturally grown, freshly harvested produce. Come say hello — we’d love to meet you in person!
          </div>
        </div>
      </div>
    </section>

    <section class="aboutThreeSection py-50">
      <div class="soilHero bg-brown py-50 text-md-start text-center">
        <div class="container">
          <div class="row">
            <div class="col-md-6 text-white pe-md-5">
              <div class="h-100 d-flex flex-column justify-content-center">
                <h6 class="fs-20 text-uppercase fw-bold">Bringing Farm to Your Neighborhood</h6>
                <p>
                 We regularly set up stalls in residential societies to bring our farm-fresh, chemical-free produce directly to your doorstep. These stalls are more than just a display — they’re an experience! We offer free samples of our freshly harvested veggies so you can taste the goodness of naturally grown food before you buy. It’s our way of building trust, sharing our values, and spreading the joy of clean eating, one home at a time.
                </p>
            
              </div>
            </div>
            <div class="col-md-6">
              <div class="imgwr mt-md-0 mt-4">
                <img class="img-fluid commanCircleImg" src="assets/images/offline-presence/bringing-farm.jpg" alt="Bringing Farm to Your Neighborhood" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="healthy-planet py-50 text-md-start text-center">
        <div class="container">
          <div class="row">
            <div class="col-md-6 order-md-1 order-2">
              <div class="imgwr mt-md-0 mt-4">
                <img class="img-fluid commanCircleImg" src="assets/images/offline-presence/freshness.jpg" alt="Freshness Meets Flavor at Your Favorite Cafes" />
              </div>
            </div>
            <div class="col-md-6 ps-md-5 order-md-2 order-1">
              <div class="h-100 d-flex flex-column justify-content-center">
                <h6 class="fs-20 text-uppercase fw-bold">Freshness Meets Flavor at Your Favorite Cafes</h6>
                <p>
                  We’ve partnered with cafes to set up special Natural or Nothing stalls where you can explore our naturally grown produce. While you sip your coffee or enjoy a meal, drop by our counter to taste free samples of fresh, chemical-free vegetables straight from our farms. It’s a fresh take on mindful eating — right where conversations and communities thrive.
                </p>
                {/* <div class="btnwr d-flex gap-3 justify-content-md-start justify-content-center">
                  <a href="" class="btn btnwhite btnSmall btnbrown-bg Lexend-font w-auto px-3 fw-medium">
                    VISIT OUR FARMER'S MARKETS
                  </a>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="organicwe py-70">
        <div class="container">
          <div class="row">
            <div class="col-12 text-white text-center maxw-810 mx-auto">
              <h2 class="mb-3">Natural or Nothing</h2>
              <p>
                Founded by a group passionate about clean eating, Natural or Nothing is a movement to make chemical-free, naturally grown produce accessible to every home.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="healthy-planet bg-primary-08 py-50 text-md-start text-center">
        <div class="container">
          <div class="row">
            <div class="col-md-6 order-md-1 order-2">
              <div class="imgwr mt-md-0 mt-4">
                <img class="img-fluid commanCircleImg" src="assets/images/offline-presence/real-food.jpg" alt="Fresh & Local – A Movement Towards Real Food" />
              </div>
            </div>
            <div class="col-md-6 ps-md-5 order-md-2 order-1">
              <div class="h-100 d-flex flex-column justify-content-center">
                <h6 class="fs-20 text-uppercase fw-bold">Fresh & Local – A Movement Towards Real Food</h6>
                <p>
                    At Natural or Nothing, we actively participate in farmers markets to celebrate real food and honest farming. These vibrant spaces connect consumers directly with farmers, allowing you to experience the freshness of our chemical-free produce, ask questions, and even taste free veggie samples. It’s more than a market — it’s a growing movement for healthier lifestyles, conscious choices, and community-driven food systems.
                </p>
                <div class="btnwr d-flex gap-3 justify-content-md-start justify-content-center">
                  <Link href="/enquire-customer" class="btn btnwhite btnSmall btnbrown-bg Lexend-font w-auto px-3 fw-medium">Enquire
                    Now!</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* <section class="offline-products py-50">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <h3 class="dark-blue-100 fs-40 Lexend-font fw-semibold mb-4 pb-3 text-center">Products you may like</h3>
          </div>
        </div>
        <div class="row row-gap-4">
          <div class="col-xl-3 col-md-6">
            <div class="contentBox product-card_box rounded-4 overflow-hidden">
              <div class="imgwr text-center py-2">
                <img class="img-orignal img-fluid" src="assets/images/offline-presence/products/product-1.svg" alt="product" />
               
              </div>
              <div class="p-3">
                <h6 class="box-title fw-medium mb-1 fs-18 profilebtns Lexend-font mb-2">10" Uber Planter UV Protected - White
              </h6>
              <div class="pricewr d-flex">
                <div class="orignal-price fs-18">₹ 675.00</div>
                <del class="discounted-price priceDel fw-light ms-2 fs-18">₹ 675.00</del>
              </div>
              <div class="mt-3">
                <a href="#" class="productcart d-inline-block fs-14 text-decoration-none text-center w-100">
                  Add To Cart
                </a>
              </div>
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-md-6">
            <div class="contentBox product-card_box rounded-4 overflow-hidden">
              <div class="imgwr text-center py-2">
                <img class="img-orignal img-fluid" src="assets/images/offline-presence/products/product-1.svg" alt="product" />
               
              </div>
              <div class="p-3">
                <h6 class="box-title fw-medium mb-1 fs-18 profilebtns Lexend-font mb-2">10" Uber Planter UV Protected - White
              </h6>
              <div class="pricewr d-flex">
                <div class="orignal-price fs-18">₹ 675.00</div>
                <del class="discounted-price priceDel fw-light ms-2 fs-18">₹ 675.00</del>
              </div>
              <div class="mt-3">
                <a href="#" class="productcart d-inline-block fs-14 text-decoration-none text-center w-100">
                  Add To Cart
                </a>
              </div>
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-md-6">
            <div class="contentBox product-card_box rounded-4 overflow-hidden">
              <div class="imgwr text-center py-2">
                <img class="img-orignal img-fluid" src="assets/images/offline-presence/products/product-1.svg" alt="product" />
               
              </div>
              <div class="p-3">
                <h6 class="box-title fw-medium mb-1 fs-18 profilebtns Lexend-font mb-2">10" Uber Planter UV Protected - White
              </h6>
              <div class="pricewr d-flex">
                <div class="orignal-price fs-18">₹ 675.00</div>
                <del class="discounted-price priceDel fw-light ms-2 fs-18">₹ 675.00</del>
              </div>
              <div class="mt-3">
                <a href="#" class="productcart d-inline-block fs-14 text-decoration-none text-center w-100">
                  Add To Cart
                </a>
              </div>
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-md-6">
            <div class="contentBox product-card_box rounded-4 overflow-hidden">
              <div class="imgwr text-center py-2">
                <img class="img-orignal img-fluid" src="assets/images/offline-presence/products/product-1.svg" alt="product" />
            
              </div>
              <div class="p-3">
                <h6 class="box-title fw-medium mb-1 fs-18 profilebtns Lexend-font mb-2">10" Uber Planter UV Protected - White
              </h6>
              <div class="pricewr d-flex">
                <div class="orignal-price fs-18">₹ 675.00</div>
                <del class="discounted-price priceDel fw-light ms-2 fs-18">₹ 675.00</del>
              </div>
              <div class="mt-3">
                <a href="#" class="productcart d-inline-block fs-14 text-decoration-none text-center w-100">
                  Add To Cart
                </a>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section> */}

    {/* <section class="companyoverview stepsection mb-5">
      <div class="container">
        <div class="row text-center stats-box">
          <div class="col-lg-3 col-md-4 col-sm-6  stat-item mb-4 mb-lg-0">
            <img src="assets/images/farmer.png" alt="farmer"/>
            <div class="stat-text">
              <strong>250+</strong>
              <span>Farmers Benefited</span>
            </div>
          </div>
          <div class="col-lg-3 col-md-4 col-sm-6  stat-item mb-4 mb-lg-0">
            <img src="assets/images/home/costumer.png" alt="costumer"/>
            <div class="stat-text">
              <strong>100+</strong>
              <span>Happy Customers</span>
            </div>
          </div>
          <div class="col-lg-3 col-md-4 col-sm-6  stat-item mb-4 mb-sm-0">
            <img src="assets/images/home/organic.png" alt="organic"/>
            <div class="stat-text">
              <strong>1.5+ Tons</strong>
              <span>Organic food produced</span>
            </div>
          </div>
          <div class="col-lg-3 col-md-4 col-sm-6  stat-item mb-4 mb-sm-0 border-0">
            <img src="assets/images/home/rated.png" alt="rated" />
            <div class="stat-text">
              <strong>4.8+</strong>
              <span>Rated</span>
            </div>
          </div>
        </div>
      </div>

    </section> */}
    
    <Counter pageType="home" />
    <HumbugerMenu />
    
  </main>
  <Footer />
  </>
  );
}
