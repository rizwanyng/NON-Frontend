"use client";
import React from "react";
import Footer from "../layouts/Footer/page";
import Header from "../layouts/Header/page";
import HumbugerMenu from "../component/humbugerMenu/page";
// import required modules
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import Link from 'next/link';

export default function Parivartan() {
  return (
    <>
      <Header />

      <main class="offline-presence-page">
        <section class="parivartan-herosection">
          <div class="container">
            <div class="herocontent maxw-710 mx-auto text-center pb-3 py4">
              {/* <p class="text-white pb-3">
                A flagship initiative of Bal Bharti Academy, driven by Natural
                or Nothing.
              </p> */}
            </div>
          </div>
        </section>

        <section class="companyoverview stepsection my-5">
          <div class="container">
            <div class="row text-center stats-box">
              <div class="col-lg-4 col-md-6 mb-lg-0 mb-3 stat-item">
                <img src="assets/images/farmer.png" alt="farmer" />
                <div class="stat-text">
                  <strong>150+</strong>
                  <span>Farmers Partnered</span>
                </div>
              </div>
              <div class="col-lg-4 col-md-6 mb-lg-0 mb-3 stat-item">
                <img src="assets/images/home/costumer.png" alt="costumer" />
                <div class="stat-text">
                  <strong>2.5+</strong>
                  <span>Tons Crop Harvested</span>
                </div>
              </div>
              <div class="col-lg-4 col-md-6 mb-lg-0 mb-3 stat-item border-0">
                <img src="assets/images/wallet.svg" alt="wallet" />
                <div class="stat-text">
                  <strong>2.5X</strong>
                  <span>Farmer's Income Growth</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="howitworkSection py-lg-5 pb-5">
          <div class="container">
            <div class="row">
              <div class="col-lg-6">
                <div class="img-wr mb-lg-0 mb-4">
                  <img
                    class="img-fluid"
                    src="assets/images/parivartan/how-it-work.png"
                    alt="how-it-work"
                  />
                </div>
              </div>
              <div class="col-lg-6 d-flex flex-column justify-content-center">
                <div class="contentwr ps-lg-5">
                  <h2 class="mb-4">How does it work?</h2>
                  <div class="listwr">
                    <div class="list">
                      <div class="d-flex gap-3">
                        <div>
                          <div class="icon circleBadge d-flex align-items-center justify-content-center">
                            <img
                              src="assets/images/parivartan/dream-live.svg"
                              alt=""
                            />
                          </div>
                        </div>
                        <div class="content">
                          <h6 class="mb-2 fs-24 fw-normal">
                            Train & Transition
                          </h6>
                          <p class="color-textarea-place fs-18 mb-0">
                            We identify marginal farmers and train them in
                            natural, chemical-free farming covering soil health,
                            crop cycles, and sustainable practices.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div class="list">
                      <div class="d-flex gap-3">
                        <div>
                          <div class="icon circleBadge d-flex align-items-center justify-content-center">
                            <img
                              src="assets/images/parivartan/guide.svg"
                              alt=""
                            />
                          </div>
                        </div>
                        <div class="content">
                          <h6 class="mb-2 fs-24 fw-normal">Support & Supply</h6>
                          <p class="color-textarea-place fs-18 mb-0">
                            Farmers receive certified seeds, bio-agri inputs,
                            and ongoing agronomy support to ensure a successful
                            switch from conventional methods.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div class="list">
                      <div class="d-flex gap-3">
                        <div>
                          <div class="icon circleBadge d-flex align-items-center justify-content-center">
                            <img
                              src="assets/images/parivartan/action.svg"
                              alt=""
                            />
                          </div>
                        </div>
                        <div class="content">
                          <h6 class="mb-2 fs-24 fw-normal">Sell & Sustain</h6>
                          <p class="color-textarea-place fs-18 mb-0">
                            We connect them directly to conscious consumers
                            through our Soil-to-Fork model, ensuring better
                            prices, no middlemen, and long-term financial
                            upliftment.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Link href={{ pathname: '/enquire-customer', query: { name: 'Parivartan' } }}
                    class="btn btnwhite btnSmall btnbrown-bg Lexend-font px-3 mt-5 fw-medium"
                  >
                    Sign me up
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="locationSection">
          <img class="img-fluid w-100" src="assets/images/map-img.svg" alt="" />
        </section>

        <section class="aboutThreeSection">
          <div class="healthy-planet py-50 text-md-start text-center">
            <div class="container">
              <div class="row">
                <div class="col-md-4 order-md-1 order-2">
                  <div class="imgwr mt-md-1 mt-4">
                    <video
                      autoplay="true"
                      muted
                      loop
                      playsinline
                      class="bg-video commanReelVideo"
                    >
                      <source
                        src="assets/videos/parivartn-change-progess.mp4"
                        type="video/mp4"
                      />
                    </video>
                  </div>
                </div>
                <div class="col-md-8 ps-md-5 order-md-2 order-1">
                  <div class="h-100 d-flex flex-column justify-content-center">
                    <h6 class="fs-20 text-uppercase fw-bold">
                      Change in Progress
                    </h6>
                    <p>
                      Project Parivartan is a nationwide movement to uplift
                      India’s marginal farmers through natural farming. Launched
                      by Bal Bharti Academy and championed by Natural or Nothing
                      as its core social cause, the project empowers farmers
                      with training, sustainable resources, and direct market
                      access.
                    </p>
                    <p>
                      By eliminating chemicals, restoring soil health, and
                      raising incomes, Parivartan is not just changing how we
                      farm it’s transforming farmer futures and consumer health,
                      one harvest at a time.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="projetc-parivartan text-center text-white">
            <h2>
              Project Parivartan: <br /> Transforming Farmers, Food & Soil
            </h2>
          </div>
          <div class="soilHero bg-brown py-50 text-md-start text-center">
            <div class="container">
              <div class="row">
                <div class="col-md-6 text-white pe-md-5">
                  <div class="h-100 d-flex flex-column justify-content-center">
                    <h6 class="fs-20 text-uppercase fw-bold mb-2">IMPACT</h6>
                    <h6 class="fs-20 text-uppercase fw-bold mb-3">
                      {" "}
                      Farmbelt – Pataudi, Haryana
                    </h6>
                    <p>
                      In Pataudi, Haryana, where marginal farmers with
                      landholdings of less than 2 acres often struggled with low
                      productivity and unstable incomes, Natural or Nothing has
                      brought about a measurable transformation.
                    </p>
                    <p>
                      The bidding in the mandis often started at shockingly low
                      rates—sometimes as little as ₹4–₹6 per kg, regardless of
                      the quality or method of cultivation. Chemical-free,
                      naturally grown vegetables fetched the same price as
                      chemically laden produce. This pricing injustice, coupled
                      with high input costs, had discouraged many, with the
                      younger generation wanting to leave farming altogether. By
                      joining hands with Natural or Nothing, the average crop
                      yields have increased by 35%, and farmer incomes have seen
                      a rise of over 60% within just one year. Prior to our
                      involvement, many of these farmers earned less than ₹5,000
                      per month from their land.
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="imgwr commanCircleImg mt-md-0 mt-4">
                    <img
                      class=""
                      src="assets/images/parivartan/gov-img.png"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="ctaHomeSection py-50 mb-50">
          <div class="container">
            <div class="row">
              <div class="col-12 text-center">
                <h2>Join the Journey of Parivartan</h2>
                <div class="btnwr d-flex gap-3 justify-content-center flex-column mt-4 align-items-center">
                  <Link
                  //  href={{ pathname: '/enquire-customer', query: { name: 'customer' } }}
                   href="/form-to-fork"
                    class="btn btnwhite btnSmall Lexend-font btnbrown-outline white-space-nowrap w-100"
                    style={{maxWidth: "300px"}}
                  >
                    Soil to Fork Subscription
                  </Link>
                  <Link href={{ pathname: '/enquire-customer', query: { name: 'Parivartan' } }}
                    class="btn btnwhite btnSmall Lexend-font btnbrown-bg white-space-nowrap w-100"
                     style={{maxWidth: "300px"}}
                  >
                    Join Parivartan
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="galleryslider-footer">
          <div class="container-fluid px-0">
            <h2 class="text-center mb-4">Our Parivartan Scrap Book</h2> 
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
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g1.jpg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g2.jpg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g3.jpg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g4.jpg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g5.jpg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g6.jpg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g7.jpg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g8.jpg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g9.jpg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g10"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g11.jpeg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g12.jpeg"
                      alt="gallery"
                    />
                  </SwiperSlide>
                  <SwiperSlide className="text-center">
                    <img
                      className="footergalleryOneToone"
                      src="assets/images/parivartan/gellary/g13.jpg"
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
