"use client";
import React, { useState } from "react";
import { FatechApi } from "../../API/FatechApi";
import { CommonAPi } from "../../API/CommonApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsLetter = async(e) =>{

      e.preventDefault(); // Prevent form from refreshing the page

      if (!email) {
        ToastMessage.Error("Please enter a valid email.");
        return;
      }
      let data = {
        email:email
      };
      try {
        let resp = await CommonAPi(Endpoints.NewsLetter,  data);
        if (resp && resp.status == true) {
          setEmail("");
          ToastMessage.Success(resp.message);
        } else {
          ToastMessage.Error(resp.message);
        }
      } catch (e) {
        if (e && e.response && e.response.data && e.response.data.message) {
          ToastMessage.Error(e.response.data.message);
        }
      }
  }

  return (
    <footer>
      <div className="mainFooter pt-5 pb-3 footer_main bg-brown footerlinks">
        <div className="container custom-contaier">
          <div className="footertop borderBottom1">
            <div className="row">
              <div className="col-xl-2 col-lg-2 col-sm-6">
                <img
                  className="footerlogo mb-2"
                  src="../assets/images/NON-Logo-white.png"
                  alt="logo"
                />
                {/* <p>The way nature truly intended</p> */}
                <div className="icon flex-wrap">
                  <Link href="https://www.facebook.com/itsnaturalornothing" target="_blank">
                    <i className="footerlinks fa-brands fa-facebook-f"></i>
                  </Link>
                  <Link href="https://linkedin.com/company/itsnaturalornothing" target="_blank">
                       <i className="footerlinks fa-brands fa-linkedin-in"></i>
                  </Link>
                  <Link href="https://www.instagram.com/itsnaturalornothing" target="_blank">
                   <i className="footerlinks fa-brands fa-instagram"></i>
                  </Link>
                  <Link href="https://youtube.com/@itsnaturalornothing" target="_blank">
                   <i className="footerlinks fa-brands fa-youtube"></i>
                  </Link>
             
                 
                 
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-sm-6 pt-4 pt-sm-0">
                <h6 className="mb-34 text-white f-18 fw-bold mb-3">
                  Choose nothing less than natural
                </h6>
                <p className="mt-3 footerlinks lighter-color">
                  We offer two powerful ways to bring pure, chemical-free food into your life: Kitchen Gardens and direct Soil-to-Fork deliveries of naturally grown vegetables, grains, and pulses completely free from chemicals, grown by farmers we empower through sustainable practices.
                </p>
                <div className="newsletter">
                  <form onSubmit={handleNewsLetter} method="post">
                    <input
                      className="form-control footersubs py-2 px-4 w-100 d-inline-block"
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e)=>{
                        setEmail(e.target.value)
                      }}
                    />
                    <button
                      className="subscribeBtn w-100 d-inline-block yellowbtn border-0 mt-3 color-primary"
                      type="submit"
                    >
                      Subscribe
                    </button>
                  </form>
                </div>
                {/* <div className="appwr gap-1 d-flex">
                  <img
                    className="img-fluid"
                    src="../assets/images/playstore.png"
                    alt="playstore"
                  />
                  <img
                    className="img-fluid"
                    src="../assets/images/applestore.png"
                    alt="applestore"
                  />
                </div> */}
              </div>
              <div className="col-xl-2 col-lg-2 col-sm-4 pt-4 pt-lg-0">
                <div className="social ms-md-auto pb-44">
                  <h6 className="mb-34 text-white f-18 fw-bold mb-3">
                    Our Products
                  </h6>
                  <div className="d-flex flex-column gap-2">
                    <Link href="/form-to-fork" className="footerlinks text-decoration-none">
                      Soil to Fork
                    </Link>
                    <Link href="/kitchen-garden" className="footerlinks text-decoration-none">
                      Kitchen Gardens
                    </Link>
                    <Link href="https://its-natural-or-nothing.myshopify.com/collections/all" className="footerlinks text-decoration-none">
                      Shop
                    </Link>
                    <Link href="/about-us" className="footerlinks text-decoration-none">
                      About us
                    </Link>
                  
                    <Link href="/parivartan" className="footerlinks text-decoration-none">
                      Project Parivartan
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-xl-2 col-lg-3 col-sm-4 pt-4 pt-lg-0">
                <div className="social ms-md-auto pb-44">
                  <h6 className="mb-34 text-white f-18 fw-bold mb-3">
                    General
                  </h6>
                  <div className="d-flex flex-column gap-2">
                    {/* <Link href="/sitemap.xml" target="_blank" className="footerlinks text-decoration-none">
                      Sitemap
                    </Link> */}
                    <Link
                      href="/terms-conditions"
                      className="footerlinks text-decoration-none"
                    >
                      Terms of Service
                    </Link>
                    <Link
                      href="/cancellation-refund-policy"
                      className="footerlinks text-decoration-none"
                    >
                      Refund & Cancellation Policy
                    </Link>

                    <Link href="/privacy-policy" className="footerlinks text-decoration-none">
                      Privacy Policy
                    </Link>

                    <Link href="/shipping-policy" className="footerlinks text-decoration-none">
                      Shipping & Delivery Policy
                    </Link>

                    <Link href="/enquire-customer" className="footerlinks text-decoration-none">
                      Contact Us
                    </Link>
                    <Link href="https://api.whatsapp.com/send/?phone=919599295211&text=Hi,%20I%20need%20more%20information.&type=phone_number&app_absent=0" target="_blank" className="footerlinks text-decoration-none">
                      Whatsapp us
                    </Link>
                    {/* <a href="#" className="footerlinks text-decoration-none">
                      Our Team
                    </a>
                    <a href="#" className="footerlinks text-decoration-none">
                      We are hiring
                    </a> */}
                    <a href="#" className="footerlinks text-decoration-none">
                      Track Order
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-6 col-sm-4 pt-4 pt-lg-0">
                <div className="social ms-md-auto pb-44">
                  <h6 className="mb-34 text-white f-18 fw-bold mb-3">
                    Our location
                  </h6>
                  <h6 className="mb-34 text-white f-14 fw-bold mb-3">
                    Head Office
                  </h6>
                  <p className="mb-1 footerlinks lighter-color">
                    Corporate Office  CEF House, B-ll/58, Mohan Co-operative Industrial Estate
                  </p>
                  <address className="footerlinks">
                    Near Badarpur Metro Station, Mathura Road New Delhi – 110044
                  </address>

                  <div className="footerlinks">
                    Phone:
                    <a href="tel:9599295211" className="footerlinks ms-2">
                      +91-9599295211
                    </a>
                  </div>
                </div>

                <div className="social ms-md-auto pb-44 mt-2">
                  <h6 className="mb-34 text-white f-14 fw-bold mb-3">
                    Corporate Office
                  </h6>
                  <p className="mb-1 footerlinks lighter-color">
                    Corporate Office  CEF House, B-ll/58, Mohan Co-operative Industrial Estate
                  </p>
                  <address className="footerlinks">
                   Near Badarpur Metro Station, Mathura Road New Delhi – 110044
                  </address>

                  <div className="footerlinks">
                    Phone:
                    <a href="tel:9599295211" className="footerlinks ms-2">
                      +91-9599295211
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12">
              <div className="copywrite footerlinks  text-center mt-5">
                © 2025 Natural or Nothing
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
