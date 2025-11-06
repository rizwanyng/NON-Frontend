"use client";
// import required modules
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import React, { useEffect, useState } from "react";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";


export default function Testimonial({ pageType, cmsData }) {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = async () => {
    try {
      let resp = await FatechApi(Endpoints.testimonial + `/${pageType}`);
      if (resp && resp.status === true) {
        setTestimonials(resp.data);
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



  // Function to add `active-center` class to center slide
  function updateActiveCenter(swiperInstance) {
    // Remove from all
    document.querySelectorAll(".swiper-slide").forEach((slide) => {
      slide.classList.remove("active-center");
    });

    // Add to center slide
    const centerSlide = swiperInstance.slides[swiperInstance.activeIndex];
    if (centerSlide) centerSlide.classList.add("active-center");
  }


  return (
    <>
      {testimonials.length > 0 ?
        <section className="testimonialsSection mb-md-5 mb-3">
          <div className="container">
            <h2 className="text-center">{cmsData ? cmsData.testimonialTitle : "Our Healthy Fam"}</h2>

            <div className="swiper testimonialsSlider">
              <Swiper
                spaceBetween={30}
                slidesPerView={3}
                loop={true}
                centeredSlides={true}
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
                navigation={false}
                modules={[Autoplay]}
                className="mySwiper "

                onSwiper={(swiper) => {
                  updateActiveCenter(swiper); // init
                }}
                onSlideChangeTransitionEnd={(swiper) => {
                  updateActiveCenter(swiper); // mimic slideChangeTransitionEnd
                }}

              >
                {testimonials.map((testimonial, index) => (
                  <SwiperSlide key={index} className="swiper-slide">
                    {/* <div className="swiper-wrapper">
                  <div className="swiper-slide text-center"> */}
                    <div className="toppart">
                      <img
                        src="assets/images/quotes.svg"
                        alt="quotes"
                        className="img-fluid quotes"
                      />
                      <p>{testimonial.message}</p>
                    </div>
                    <div className="bottompart d-flex justify-content-center align-items-center flex-column">
                      <img
                        src={testimonial.image}
                        className="testimonialsImage"
                        alt={`client-${index}`}
                      />
                      <span className="name">{testimonial.name}</span>
                      <span className="occu">{testimonial.location}</span>
                    </div>
                    {/* </div>
                </div> */}
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </section>
        : ""}
    </>
  );
}
