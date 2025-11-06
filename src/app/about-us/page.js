"use client";
import React from "react";
import Footer from "../layouts/Footer/page";
import Header from "../layouts/Header/page";
import HumbugerMenu from "../component/humbugerMenu/page";
// import required modules
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";

export default function AboutUs() {
  return (
    <>
      <Header />

      <main class="about-page">
        <section class="about-herosection about-herosection-noSpacing">
          <video autoplay="true" muted loop playsinline class="bg-video">
            <source src="assets/videos/about-us.mp4" type="video/mp4" />
          </video>
          {/* <div class="overlay"></div> */}
          <div class="container">
            <div class="herocontent maxw-710 mx-auto text-center pb-3"></div>
          </div>
        </section>

        <section class="belowbannerSectionCommon">
          <div class="container">
            <div class="row">
              <h2 class="text-capitalize text-center mb-4">
                Our Philosophy: Why Natural or Nothing
              </h2>
              <div class="col-12 mx-auto fs-24 Lh-29 fw-medium text-center text-capitalize maxw-810">
                Before food became a product and farming turned into a race for
                labels and profits, nature had its own way—pure, simple, and
                sustainable. We’re bringing that back. No chemicals. No
                shortcuts. No greenwashing. Just food grown with integrity, the
                way nature intended.
              </div>
            </div>
          </div>
        </section>

        <section class="aboutThreeSection">
          <div class="soilHero bg-brown py-50 text-md-start text-center">
            <div class="container">
              <div class="row">
                <div class="col-md-6 text-white pe-md-5">
                  <div class="h-100 d-flex flex-column justify-content-center">
                    <h6 class="fs-20 text-uppercase fw-bold">
                      Urban Farmer – The Origin (2022)
                    </h6>
                    <p>
                      We started as Urban Farmer in 2022 with a humble yet
                      ambitious mission—to reconnect people with their food and
                      bring farming back to its purest form. Disillusioned by
                      the “organic” hype that often hid unhealthy practices
                      behind shiny labels, we chose a different path: natural
                      farming.
                    </p>
                    <p>
                      We rejected synthetic inputs and commercial shortcuts,
                      relying only on sun, soil, water, and patience—nature’s
                      real ingredients.
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="imgwr mt-md-0 mt-4 commanCircleImg">
                    <img
                      class=""
                      src="assets/images/about/Urban-Farmer.png"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="healthy-planet py-50 text-md-start text-center">
            <div class="container">
              <div class="row">
                <div class="col-md-6 order-md-1 order-2">
                  <div class="imgwr mt-md-0 mt-4 commanCircleImg">
                    <img
                      class=""
                      src="assets/images/about/What-we-do.png"
                      alt=""
                    />
                  </div>
                </div>
                <div class="col-md-6 ps-md-5 order-md-2 order-1">
                  <div class="h-100 d-flex flex-column justify-content-center">
                    <h6 class="fs-20 text-uppercase fw-bold">What we do</h6>
                    <p>
                      Over past 3 years, our mission evolved into two powerful
                      offerings:
                    </p>
                    <h6 class="fs-20 text-uppercase fw-bold">
                      Kitchen Gardens
                    </h6>
                    <p>
                      We help families transform their balconies, terraces, and
                      backyards into thriving kitchen gardens. Our team handles
                      everything—from setup to seasonal replanting—empowering
                      you to grow chemical-free food at home.
                    </p>
                    <h6 class="fs-20 text-uppercase fw-bold">
                      SOIL-TO-FORK SUBSCRIPTIONS
                    </h6>
                    <p>
                      For those who prefer convenience, we deliver
                      naturally-grown vegetables, grains, and pulses directly
                      from our chemical-free farm belts to your doorstep. You
                      know where your food comes from—every step of the way.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="conscious-cattle bg-primary-08 py-50 text-md-start text-center">
            <div class="container">
              <div class="row">
                <div class="col-md-6 pe-md-5">
                  <div class="h-100 d-flex flex-column justify-content-center">
                    <h6 class="fs-20 text-uppercase fw-bold">
                      Our Cause: Project Parivartan
                    </h6>
                    <p>
                      At the heart of Natural or Nothing lies Project
                      Parivartan—our grassroots initiative to transform farming
                      from the ground up. It’s our commitment to uplift marginal
                      farmers through chemical-free, sustainable agriculture
                      that restores soil health and secures their livelihoods.
                      By training farmers, enhancing incomes, and building
                      direct market linkages, Parivartan isn’t just about better
                      food—it’s about building a fairer, healthier future for
                      the people who grow it.
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="imgwr mt-md-0 mt-4 commanCircleImg">
                    <img
                      class=""
                      src="assets/images/about/Our-Cause_ Project Parivartan.png"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="healthy-planet py-50 text-md-start text-center">
            <div class="container">
              <div class="row">
                <div class="col-md-6 order-md-1 order-2">
                  <div class="imgwr mt-md-1 mt-4">
                    <video
                      autoplay="true"
                      muted
                      loop
                      playsinline
                      class="bg-video commanCircleVideo"
                    >
                      <source src="assets/videos/Vision.mp4" type="video/mp4" />
                    </video>
                  </div>
                </div>
                <div class="col-md-6 ps-md-5 order-md-2 order-1">
                  <div class="h-100 d-flex flex-column justify-content-center">
                    <h6 class="fs-20 text-uppercase fw-bold">Our Vision</h6>
                    <ul class=" text-start">
                      <li>Farming respects nature, not exploits it</li>
                      <li>Families grow closer to their food</li>
                      <li>Farmers prosper without harming the earth</li>
                      <li>
                        Every plate is filled with honest, nourishing food
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="NFPstepsSection py-md-5 pb-5">
          <div class="container">
            <div class="row">
              <div class="col-12 text-center mb-3">
                <h2>Natural Farming Practices – Step by Step</h2>
              </div>
            </div>
            <div class="row">
              <div class="col-lg-3 col-md-4 col-sm-6">
                <div class="boxwr text-center p-3 position-relative">
                  <div class="number badge-44">1</div>
                  <div class="icon">
                    <img
                      class="img-fluid"
                      src="assets/images/about/steps/Seed-Treatment.svg"
                      alt="Seed-Treatment"
                    />
                  </div>
                  <div class="">
                    <h5
                      class="fw-bold d-flex justify-content-center align-items-center fs-14"
                      style={{ padding: "0 35px" }}
                    >
                      Seed Treatment
                    </h5>
                    <img
                      src="assets/images/about/steps/steps-arrow.svg"
                      alt=""
                    />
                    <h5 class="fw-bold d-flex justify-content-center align-items-center fs-14 pt-2">
                      Beejamrit Application
                    </h5>
                    <p class="fw-medium">
                      Protects seeds naturally and boosts germination strength.
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-lg-3 col-md-4 col-sm-6">
                <div class="boxwr text-center p-3 position-relative">
                  <div class="number badge-44">2</div>
                  <div class="icon">
                    <img
                      class="img-fluid"
                      src="assets/images/about/steps/Soil-Preparation.svg"
                      alt="Soil-Preparation"
                    />
                  </div>
                  <div class="">
                    <h5
                      class="fw-bold d-flex justify-content-center align-items-center fs-14"
                      style={{ padding: "0 35px" }}
                    >
                      Soil Preparation
                    </h5>
                    <img
                      src="assets/images/about/steps/steps-arrow.svg"
                      alt=""
                    />
                    <h5 class="fw-bold d-flex justify-content-center align-items-center fs-14 pt-2">
                      Add Bio-Manure
                    </h5>
                    <p class="fw-medium">
                      Enriches soil with organic nutrients for healthier crops.
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-lg-3 col-md-4 col-sm-6">
                <div class="boxwr text-center p-3 position-relative">
                  <div class="number badge-44">3</div>
                  <div class="icon">
                    <img
                      class="img-fluid"
                      src="assets/images/about/steps/Sowing.svg"
                      alt="Sowing"
                    />
                  </div>
                  <div class="">
                    <h5
                      class="fw-bold d-flex justify-content-center align-items-center fs-14"
                      style={{ padding: "0 35px" }}
                    >
                      Sowing
                    </h5>
                    <img
                      src="assets/images/about/steps/steps-arrow.svg"
                      alt=""
                    />
                    <h5 class="fw-bold d-flex justify-content-center align-items-center fs-14 pt-2">
                      {" "}
                      Timely and Proper Seed Placement
                    </h5>
                    <p class="fw-medium">
                      Ensures strong root development and uniform growth.
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-lg-3 col-md-4 col-sm-6">
                <div class="boxwr text-center p-3 position-relative">
                  <div class="number badge-44">4</div>
                  <div class="icon">
                    <img
                      class="img-fluid"
                      src="assets/images/about/steps/Jivamrut-Application.svg"
                      alt="ivamrut-Application"
                    />
                  </div>
                  <div class="">
                    <h5
                      class="fw-bold d-flex justify-content-center align-items-center fs-14"
                      style={{ padding: "0 35px" }}
                    >
                      Jivamrut Application
                    </h5>
                    <img
                      src="assets/images/about/steps/steps-arrow.svg"
                      alt=""
                    />
                    <h5 class="fw-bold d-flex justify-content-center align-items-center fs-14 pt-2">
                      Boost Soil Microbes
                    </h5>
                    <p class="fw-medium">
                      Activates soil life, enhancing nutrient availability to
                      plants.
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-lg-3 col-md-4 col-sm-6">
                <div class="boxwr text-center p-3 position-relative">
                  <div class="number badge-44">5</div>
                  <div class="icon">
                    <img
                      class="img-fluid"
                      src="assets/images/about/steps/Mulching.svg"
                      alt="Mulching"
                    />
                  </div>
                  <div class="">
                    <h5
                      class="fw-bold d-flex justify-content-center align-items-center fs-14"
                      style={{ padding: "0 35px" }}
                    >
                      Mulching
                    </h5>
                    <img
                      src="assets/images/about/steps/steps-arrow.svg"
                      alt=""
                    />
                    <h5 class="fw-bold d-flex justify-content-center align-items-center fs-14 pt-2">
                      Retain Moisture & Suppress Weeds
                    </h5>
                    <p class="fw-medium">
                      Keeps the soil cool, moist, and weed-free without
                      chemicals.
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-lg-3 col-md-4 col-sm-6">
                <div class="boxwr text-center p-3 position-relative">
                  <div class="number badge-44">6</div>
                  <div class="icon">
                    <img
                      class="img-fluid"
                      src="assets/images/about/steps/Moisture-Management.svg"
                      alt="Moisture-Management"
                    />
                  </div>
                  <div class="">
                    <h5
                      class="fw-bold d-flex justify-content-center align-items-center fs-14"
                      style={{ padding: "0 35px" }}
                    >
                      Moisture Management
                    </h5>
                    <img
                      src="assets/images/about/steps/steps-arrow.svg"
                      alt=""
                    />
                    <h5 class="fw-bold d-flex justify-content-center align-items-center fs-14 pt-2">
                      Whapasa (Air + Moisture)
                    </h5>
                    <p class="fw-medium">
                      Maintains just the right balance for root breathing and
                      growth.
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-lg-3 col-md-4 col-sm-6">
                <div class="boxwr text-center p-3 position-relative">
                  <div class="number badge-44">7</div>
                  <div class="icon">
                    <img
                      class="img-fluid"
                      src="assets/images/about/steps/Natural-Pest-Control.svg"
                      alt="Natural-Pest-Control"
                    />
                  </div>
                  <div class="">
                    <h5
                      class="fw-bold d-flex justify-content-center align-items-center fs-14"
                      style={{ padding: "0 35px" }}
                    >
                      Natural Pest Control
                    </h5>
                    <img
                      src="assets/images/about/steps/steps-arrow.svg"
                      alt=""
                    />
                    <h5 class="fw-bold d-flex justify-content-center align-items-center fs-14 pt-2">
                      Use Neemastra / Agniastra
                    </h5>
                    <p class="fw-medium">
                      Fights pests safely with plant-based bio-sprays.
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-lg-3 col-md-4 col-sm-6">
                <div class="boxwr text-center p-3 position-relative">
                  <div class="number badge-44">8</div>
                  <div class="icon">
                    <img
                      class="img-fluid"
                      src="assets/images/about/steps/Harvesting.svg"
                      alt="Harvesting"
                    />
                  </div>
                  <div class="">
                    <h5
                      class="fw-bold d-flex justify-content-center align-items-center fs-14"
                      style={{ padding: "0 35px" }}
                    >
                      Harvesting
                    </h5>
                    <img
                      src="assets/images/about/steps/steps-arrow.svg"
                      alt=""
                    />
                    <h5 class="fw-bold d-flex justify-content-center align-items-center fs-14 pt-2">
                      {" "}
                      Timely Crop Collection
                    </h5>
                    <p class="fw-medium">
                      Maximizes yield quality and ensures nutrient-rich produce.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="galleryslider-footer">
          <div class="container-fluid px-0">
            <h2 class="text-center mb-4">Impact and Recognition</h2>
            <div class="imagesgallery">
              <div class="swiper kg-gallerySliderfooter">
                <Swiper
                  spaceBetween={10}
                  slidesPerView={4}
                  autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                  }}
                  breakpoints={{
                    0: {
                      slidesPerView: 1,
                      spaceBetween: "10px",
                    },
                    575: {
                      slidesPerView: 2,
                      spaceBetween: "10px",
                    },
                    992: {
                      slidesPerView: 3,
                      spaceBetween: "10px",
                    },
                    1199: {
                      slidesPerView: 4,
                      spaceBetween: "10px",
                    },
                  }}
                  navigation={false}
                  modules={[Autoplay]}
                  className="mySwiper"
                >
                  <SwiperSlide className="text-center">
                    <img
                      class="w-100 h-100"
                      src="assets/images/footer-slider/slide-1.svg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      class="w-100 h-100"
                      src="assets/images/footer-slider/slide-2.svg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      class="w-100 h-100"
                      src="assets/images/footer-slider/slide-3.svg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      class="w-100 h-100"
                      src="assets/images/footer-slider/slide-1.svg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      class="w-100 h-100"
                      src="assets/images/footer-slider/slide-2.svg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </section>

        <HumbugerMenu />
      </main>

      <Footer />
    </>
  );
}
