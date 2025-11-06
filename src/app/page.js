"use client";
import Link from "next/link";
import Community from "./component/community/page";
import Header from "./layouts/Header/page";
// import required modules
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import Information from "./component/information/page";
import WhyChoose from "./component/whyChoose/page";
import Counter from "./component/counter/page";
import HumbugerMenu from "./component/humbugerMenu/page";
import Footer from "./layouts/Footer/page";
import SubscriptionPlans from "./component/SubscriptionPlans";
import React, { useState, useEffect } from "react";
import { FatechApi } from "./API/FatechApi";
import { CommonAPi } from "./API/CommonApi";
import { Endpoints } from "./API/Endpoints";
import ToastMessage from "./Utils/ToastMessage";

import Testimonial from "./component/testimonial/page";

export default function Home() {
  const [cmsData, setCmsData] = useState(null);
  const [videoData, setVideoData] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState("");

  const [experienceFirstData, setExperienceFirstData] = useState([]);
  const [experienceSecondData, setExperienceSecondData] = useState([]);

  const [grains, setGrains] = useState([]);
  const [superfoods, setSuperfoods] = useState([]);
  const [agriInputs, setAgriInputs] = useState([]);
  const [bannerProduct, setBannerProduct] = useState([]);
  const [products, setProducts] = useState([]);


  const handleModalClose = () =>{
      const video = document.getElementById('modalVideo');
    
      if (video) {
        video.pause();
      }
  };

  useEffect(() => {
    // Fetch CMS data from the public folder
    fetchCmsData();
    fetchVideo();
    GetExperience("home", "first");
    GetExperience("home", "second");
    getProduct();
  }, []);

  const getProduct = async () => {
    try {
      const response = await FatechApi(Endpoints.Product);
      if (response && response.status == true) {
          console.log(response.data['grains']);
          setGrains(response.data['grains'] || []);
          setSuperfoods(response.data['superfoods'] || []);
          setAgriInputs(response.data['agri-inputs'] || []);
          setBannerProduct(response.data['banner-product'] || []);
          setProducts(response.products || []);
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
  }

  const fetchCmsData = async () => {
    try { 
      const response = await FatechApi(Endpoints.HomeCMS);
      if (response && response.status == true) {
        setCmsData(response?.data);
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

  const fetchVideo = async () => {
      try { 
        const response = await FatechApi(Endpoints.video);
        if (response && response.status == true) {
          setVideoData(response?.data);
        }
      } catch (e) {
        if (e && e.response && e.response.data && e.response.data.message) {
          ToastMessage.Error(e.response.data.message);
        }
      }
  };

   const GetExperience = async (page, section) => {
      let data = {
        page,
        section
      }
      try { 
        const response = await CommonAPi(Endpoints.Experience, data);
        if (response && response.status == true) {
          if(section == 'first'){
            setExperienceFirstData(response?.data);
          }else{
            setExperienceSecondData(response?.data);
          }
        }
      } catch (e) {
        if (e && e.response && e.response.data && e.response.data.message) {
          ToastMessage.Error(e.response.data.message);
        }
      }
  };

  return (
    <>
      <Header />
      <main>
        <section className="herosection">
          <div className="container">
            <div className="herocontent maxw-710 mx-auto text-center pb-3">
              <h1 className="text-white"> {cmsData?.bannerTitle ? cmsData.bannerTitle : ""}</h1>
              <p className="text-white pb-3">
                {cmsData?.bannerDescription ? cmsData.bannerDescription : ""}
              </p>
              <div className="btnwr d-flex gap-3 justify-content-center align-items-center flex-column flex-sm-row">
                <a
                  href="https://its-natural-or-nothing.myshopify.com/collections/all"
                  target="_blank"
                  className="btn btnwhite btnSmall Lexend-font btnwhite-bg"
                >
                  {cmsData?.bannerShopTitle ? cmsData.bannerShopTitle : ""}
                </a>
                <Link
                  href="/form-to-fork"
                  className="btn btnwhite btnSmall Lexend-font btnwhite-outline"
                >
                  {cmsData?.bannerSubscribeTitle ? cmsData.bannerSubscribeTitle : ""}
                </Link>
              </div>
            </div>
            <div className="heroProducts d-none d-md-flex gap-3 flex-wrap mt-5 mt-lg-2 ">
              {bannerProduct.map((item, index)=>{
                return (
                  <div className="pro bg-white maxw-120 br-8 text-center" key={index}>
                    <div className="img-content">
                      <img
                        src={item.image ? item.image  :"assets/images/products/turmeric-powder.jpg"}
                        alt="turmeric-powder"
                      />
                      <div>
                        <h5 className="fs-16 fw-bold primary-color">
                         {item.title}
                        </h5>
                        <span className="fw-medium fs-16 primary-color">₹   {item.price}</span>
                      </div>
                    </div>

                    <div className="proContent text-center">
                      <Link href={item.url} traget="_blank" className="productcart d-inline-block">
                        <img
                          className="cart-small-white img-fluid"
                          src="assets/images/cart-small-white.svg"
                          alt="cart"
                        />
                        <img
                          className="cart-small-brown img-fluid"
                          src="assets/images/cart-small-brown.svg"
                          alt="cart"
                        />
                      </Link>
                    </div>
                  </div>
                )
              })}
             
             
            </div>
          </div>
          <div className="heroFooter d-none d-md-block">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6 col-sm-8 col-8 h-100">
                  <div className="heroreview d-flex h-100">
                    {/* <div className="star fs-12">
                      <div className="text-white">
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                      </div>
                      <div className="text-white fs-12">
                        {" "}
                        <span className="text-decoration-underline">
                          45
                        </span>{" "}
                        verified 5-star reviews
                      </div>
                    </div> */}
                    <div className="content h-100">
                      <p className="text-white fs-16 Lh-20 mb-2 mt-1">
                        "{cmsData?.bannerFooterDescription ? cmsData.bannerFooterDescription : ""}"
                      </p>
                      <span className="text-white fs-16">
                        {cmsData?.bannerFooterTitle ? cmsData.bannerFooterTitle : ""}
                      </span>
                    </div>
                  </div>
                </div>
                {/* <div className="col-lg-6 col-sm-4  col-4 text-end">
                  <img src="assets/images/home/circle-offer.svg" alt="" />
                </div> */}
              </div>
            </div>
          </div>
        </section>

        <Information {...{
            data:experienceFirstData
        }}/>

        <section className="IFTSection">
          <div className="container">
            <div className="row">
              <div className="col-12 text-center mb-md-5 mb-2">
                <h2> {cmsData?.forkExperienceTitle ? cmsData.forkExperienceTitle : ""}</h2>
                <p className="maxw-710 mx-auto fs-24 fw-medium">
                  {cmsData?.forkExperienceDescription ? cmsData.forkExperienceDescription : ""}
                </p>
              </div>
            </div>
            <div className="row">
              {experienceSecondData?.map((card, index) => (
                <div
                  key={index}
                  className="col-lg-4 col-md-6 text-center mb-lg-0 mb-4"
                >
                  <div className="contentBox">
                    <div className="iconWr mb-3">
                      <img className="img-orignal" src={card.image} alt={card.title} />
                    </div>
                    <div className="box-title fw-medium mb-1 title-18">{card.title}</div>
                    <p className="fs-16 Lh-20">{card.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SubscriptionPlans {...{cmsData}} />

        <Community {...{cmsData}} />

        <section className="homeProducts py-100">
          <div className="container">
            <h2 className="text-center pb-md-4 pb-3">
              {cmsData?.varietyProductsTitle ? cmsData.varietyProductsTitle : "Choose from our variety of products"}
            </h2>

            <div className="container">
              <ul
                className="nav nav-tabs border-0 gap-3 justify-content-center mb-4"
                id="productTab"
                role="tablist"
              >
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link active"
                    id="all-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#all"
                    type="button"
                    role="tab"
                  >
                    All Products
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link"
                    id="best-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#best"
                    type="button"
                    role="tab"
                  >
                    Grains
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link"
                    id="trending-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#trending"
                    type="button"
                    role="tab"
                  >
                    Super Foods
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link"
                    id="new-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#new"
                    type="button"
                    role="tab"
                  >
                    Agri Inputs
                  </button>
                </li>
              </ul>

              <div className="tab-content" id="productTabContent">
                <div
                  className="tab-pane fade show active"
                  id="all"
                  role="tabpanel"
                >
                  <div className="swiper allproSlider">
                    <Swiper
                      spaceBetween={30}
                      slidesPerView={3}
                      autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                      }}
                      breakpoints={{
                        0: {
                          slidesPerView: 1,
                          spaceBetween: 10,
                        },
                        768: {
                          slidesPerView: 2,
                          spaceBetween: 30,
                        },
                        992: {
                          slidesPerView: 3,
                          spaceBetween: 30,
                        },
                      }}
                      navigation={{
                        nextEl: ".swiper-button-next",
                        prevEl: ".swiper-button-prev"
                      }}
                      modules={[Autoplay, Navigation]}
                      className="mySwiper"
                    >
                      {products.map((item, index)=>{
                        return (
                            <SwiperSlide key={index}>
                              <div className="product-card">
                                <div className="imgwr">
                                  <img
                                    src={item.image ? item.image :"assets/images/products/cherry1.png"}
                                          alt={item.title}
                                    className="w-full h-[200px] object-cover"
                                  />
                                </div>
                                <div className="contentwr px-3">
                                  <h5 className="primary-color mb-3 mt-3 fs-20 shopify-slider-title">
                                    {item.title}
                                  </h5>
                                  <div className="price primary-color">₹ {item.price}</div>
                                  <Link href={item.url} traget="_blank" className="productcart d-inline-block">
                                    <img
                                      className="cart-medium-white img-fluid"
                                      src="assets/images/cart-small-white.svg"
                                      alt="cart"
                                    />
                                    <img
                                      className="cart-medium-brown img-fluid"
                                      src="assets/images/cart-small-brown.svg"
                                      alt="cart"
                                    />
                                  </Link >
                                </div>
                              </div>
                            </SwiperSlide>
                        )
                      })}
                      
                     
                    </Swiper>

                    <div className="arrowsBtn_wr flexBoxCenter defaultArrowNone">
                      <div className="swiper-button-next">
                        <i className="fa fa-arrow-right" aria-hidden="true"></i>
                      </div>
                      <div className="swiper-button-prev">
                        <i className="fa fa-arrow-left" aria-hidden="true"></i>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="tab-pane fade" id="best" role="tabpanel">
                  <div className="swiper allproSlider">
                     <Swiper
                      spaceBetween={30}
                      slidesPerView={3}
                      autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                      }}
                      breakpoints={{
                        0: {
                          slidesPerView: 1,
                          spaceBetween: 10,
                        },
                        768: {
                          slidesPerView: 2,
                          spaceBetween: 30,
                        },
                        992: {
                          slidesPerView: 3,
                          spaceBetween: 30,
                        },
                      }}
                        navigation={{
                        nextEl: ".swiper-button-next",
                        prevEl: ".swiper-button-prev"
                      }}
                      modules={[Autoplay, Navigation]}
                      className="mySwiper"
                    >
                      {grains.map((item, index)=>{
                        return (
                            <SwiperSlide key={index}>
                              <div className="product-card">
                                <div className="imgwr">
                                  <img
                                    src={item.image ? item.image :"assets/images/products/cherry1.png"}
                                        alt={item.title}
                                    className="w-full h-[200px] object-cover "
                                  />
                                </div>
                                <div className="contentwr px-3">
                                  <h5 className="primary-color mb-3 mt-3 fs-20 shopify-slider-title">
                                    {item.title}
                                  </h5>
                                  <div className="price primary-color">₹ {item.price}</div>
                                  <Link href={item.url} traget="_blank" className="productcart d-inline-block">
                                    <img
                                      className="cart-medium-white img-fluid"
                                      src="assets/images/cart-small-white.svg"
                                      alt="cart"
                                    />
                                    <img
                                      className="cart-medium-brown img-fluid"
                                      src="assets/images/cart-small-brown.svg"
                                      alt="cart"
                                    />
                                  </Link >
                                </div>
                              </div>
                            </SwiperSlide>
                        )
                      })}
                      
                     
                    </Swiper>
                      <div className="arrowsBtn_wr flexBoxCenter defaultArrowNone">
                      <div className="swiper-button-next">
                        <i className="fa fa-arrow-right" aria-hidden="true"></i>
                      </div>
                      <div className="swiper-button-prev">
                        <i className="fa fa-arrow-left" aria-hidden="true"></i>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="tab-pane fade" id="trending" role="tabpanel">
                  <div className="swiper allproSlider">
                      <Swiper
                      spaceBetween={30}
                      slidesPerView={3}
                      autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                      }}
                      breakpoints={{
                        0: {
                          slidesPerView: 1,
                          spaceBetween: 10,
                        },
                        768: {
                          slidesPerView: 2,
                          spaceBetween: 30,
                        },
                        992: {
                          slidesPerView: 3,
                          spaceBetween: 30,
                        },
                      }}
                       navigation={{
                        nextEl: ".swiper-button-next",
                        prevEl: ".swiper-button-prev"
                      }}
                      modules={[Autoplay, Navigation]}
                      className="mySwiper"
                    >
                      {superfoods.map((item, index)=>{
                        return (
                            <SwiperSlide key={index}>
                              <div className="product-card">
                                <div className="imgwr">
                                  <img
                                    src={item.image ? item.image :"assets/images/products/cherry1.png"}
                                         alt={item.title}
                                    className="w-full h-[200px] object-cover"
                                  />
                                </div>
                                <div className="contentwr px-3">
                                  <h5 className="primary-color mb-3 mt-3 fs-20 shopify-slider-title">
                                    {item.title}
                                  </h5>
                                  <div className="price primary-color">₹ {item.price}</div>
                                  <Link href={item.url} traget="_blank" className="productcart d-inline-block">
                                    <img
                                      className="cart-medium-white img-fluid"
                                      src="assets/images/cart-small-white.svg"
                                      alt="cart"
                                    />
                                    <img
                                      className="cart-medium-brown img-fluid"
                                      src="assets/images/cart-small-brown.svg"
                                      alt="cart"
                                    />
                                  </Link >
                                </div>
                              </div>
                            </SwiperSlide>
                        )
                      })}
                      
                     
                    </Swiper>
                      <div className="arrowsBtn_wr flexBoxCenter defaultArrowNone">
                      <div className="swiper-button-next">
                        <i className="fa fa-arrow-right" aria-hidden="true"></i>
                      </div>
                      <div className="swiper-button-prev">
                        <i className="fa fa-arrow-left" aria-hidden="true"></i>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="tab-pane fade" id="new" role="tabpanel">
                  <div className="swiper allproSlider">
                      <Swiper
                      spaceBetween={30}
                      slidesPerView={3}
                      autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                      }}
                      breakpoints={{
                        0: {
                          slidesPerView: 1,
                          spaceBetween: 10,
                        },
                        768: {
                          slidesPerView: 2,
                          spaceBetween: 30,
                        },
                        992: {
                          slidesPerView: 3,
                          spaceBetween: 30,
                        },
                      }}
                       navigation={{
                        nextEl: ".swiper-button-next",
                        prevEl: ".swiper-button-prev"
                      }}
                      modules={[Autoplay, Navigation]}
                      className="mySwiper"
                    >
                      {agriInputs.map((item, index)=>{
                        return (
                            <SwiperSlide key={index}>
                              <div className="product-card">
                                <div className="imgwr">
                                  <img
                                    src={item.image ? item.image :"assets/images/products/cherry1.png"}
                                    alt={item.title}
                                    className="w-full h-[200px] object-cover"
                                  />
                                </div>
                                <div className="contentwr px-3">
                                  <h5 className="primary-color mb-3 mt-3 fs-20 shopify-slider-title">
                                    {item.title}
                                  </h5>
                                  <div className="price primary-color">₹ {item.price}</div>
                                  <Link href={item.url} traget="_blank" className="productcart d-inline-block">
                                    <img
                                      className="cart-medium-white img-fluid"
                                      src="assets/images/cart-small-white.svg"
                                      alt="cart"
                                    />
                                    <img
                                      className="cart-medium-brown img-fluid"
                                      src="assets/images/cart-small-brown.svg"
                                      alt="cart"
                                    />
                                  </Link >
                                </div>
                              </div>
                            </SwiperSlide>
                        )
                      })}
                      
                     
                    </Swiper>
                      <div className="arrowsBtn_wr flexBoxCenter defaultArrowNone">
                      <div className="swiper-button-next">
                        <i className="fa fa-arrow-right" aria-hidden="true"></i>
                      </div>
                      <div className="swiper-button-prev">
                        <i className="fa fa-arrow-left" aria-hidden="true"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center mt-4">
                <Link href="https://its-natural-or-nothing.myshopify.com/collections/all" traget="_blank" className="view-all primary-color mb-3">
                  View All Products →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <WhyChoose pageType="home" {...{cmsData}}/>

        <Testimonial pageType="home" {...{cmsData}}/>
        <section class=" py-50">
          <div class="container">
            <div class="row">
              <div class="col-12">
                <div class="reviewSliderWr">
                  <Swiper
                    modules={[Navigation]}
                    spaceBetween={20}
                    slidesPerView={1}
                    navigation
                    breakpoints={{
                      768: { slidesPerView: 2 },
                      1024: { slidesPerView: 4 },
                    }}
                  >
                    {videoData.map((src, index) => (
                      <SwiperSlide key={index}>
                        <div className="video-frame pinkGradient position-relative text-center">
                          <video
                            autoPlay
                            muted
                            loop
                            className="w-100 object-fit-cover commanReelVideo"
                            // style={{ height: "300px", borderRadius: "20px" }}
                          >
                            <source src={src.media} type="video/mp4" />
                          </video>
                          <div
                            className="video-overlay position-absolute top-50 start-50 translate-middle"
                            data-bs-toggle="modal"
                            data-bs-target="#videoModal"
                            data-video={src.media}
                            onClick={() => setSelectedVideo(src.media)}
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-circle-play fa-2x text-white"></i>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div
          class="modal fade"
          id="videoModal"
          tabindex="-1"
          aria-labelledby="videoModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content">
              <div class="modal-header">
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={handleModalClose}
                ></button>
              </div>
              <div class="modal-body">
                {selectedVideo && (
                  <video
                    id="modalVideo"
                    src={selectedVideo}
                    autoPlay
                    controls
                    className="w-100"
                    style={{
                      width: "100%",
                      height: "400px",
                      maxWidth: "800px",
                      borderRadius: "12px",
                      objectFit: "contain",
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
        <Counter pageType="home" />

        <section class="py-50">
          <div class="container">
            <div class="row">
              <div class="col-12 text-center mb-4">
                <h2>Our Purity Promise</h2>
              </div>
            </div>
           <div class="badge-container">
              <div class="badge-card">
                <img src="assets/images/home/ecocert.jpg" alt="Ecocert Certified" />
              </div>
              <div class="badge-card">
                <img src="assets/images/home/fco.jpg" alt="FDA Approved" />
              </div>
              <div class="badge-card">
                <img src="assets/images/home/fssai.jpg" alt="FSSAI Certified" />
              </div>
              <div class="badge-card">
                <img src="assets/images/home/iso.png" alt="ISO 9001:2015 Certified" />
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
