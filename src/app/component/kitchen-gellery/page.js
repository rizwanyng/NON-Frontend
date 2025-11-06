"use client";
import React, { useEffect, useState } from "react";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";
// import required modules
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";

export default function KitchenGellery({ section }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = async () => {
    try {
      let resp = await FatechApi(Endpoints.GetKitchenGardenGallery + `/${section}`);
      if (resp && resp.status === true) {
        setData(resp.data);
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

  return (
    <>
      {data.length > 0 ? (
        <div class="swiper knowDiff-slider-1">
          <Swiper
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={true}
            modules={[Autoplay, Pagination]}
            className="mySwiper"
          >
            {data.map((item, index) => (
              <SwiperSlide key={index}>
                <img
                  src={item.image}
                  alt={`terrace-slide-${index}`}
                  className="img-fluid"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ) : (
        ""
      )}
    </>
  );
}
