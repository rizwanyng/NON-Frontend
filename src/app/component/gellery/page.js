"use client";
import React, { useEffect, useState } from "react";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";
// import required modules
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
export default function gellery({ pageType }) {
    const [data, setData] = useState([]);

    useEffect(() => {
        handleGetData();
    }, []);

    const handleGetData = async () => {
        try {
        let resp = await FatechApi(Endpoints.Gellery + `/${pageType}`);
            if (resp && resp.status === true) {
                setData(resp.data);
            }
        } catch (e) {
            if (e && e.response && e.response.data && e.response.data.message) {
                ToastMessage.Error(e.response.data.message);
            }
        }
    };
  // const kitchenData =  [
  //     "assets/images/parivartan/gellary/g1.jpg",
  //     "assets/images/parivartan/gellary/g2.jpg",
  //     "assets/images/parivartan/gellary/g3.jpg",
  //     "assets/images/parivartan/gellary/g4.jpg",
  //     "assets/images/parivartan/gellary/g5.jpg",
  //     "assets/images/parivartan/gellary/g6.jpg",
  //     "assets/images/parivartan/gellary/g7.jpg",
  //     "assets/images/parivartan/gellary/g8.jpg",
  //     "assets/images/parivartan/gellary/g9.jpg",
  //     // "assets/images/parivartan/gellary/g10",     // ⚠️ Missing file extension? Add `.jpg` or `.png` if needed
  //     "assets/images/parivartan/gellary/g11.jpeg",
  //     "assets/images/parivartan/gellary/g12.jpeg",
  //     "assets/images/parivartan/gellary/g13.jpg",
  //   ];

  // const forkData = [
  //    "assets/images/fork-gellery/1.png",
  //     "assets/images/fork-gellery/2.png",
  //     "assets/images/fork-gellery/3.png",
  //     "assets/images/fork-gellery/4.png",
  //     "assets/images/fork-gellery/5.png",
  //     "assets/images/fork-gellery/6.png",
  //     "assets/images/fork-gellery/7.png",
  //     "assets/images/fork-gellery/8.png",
    
  // ];

  // const galleryImages = pageType === "kitchen" ? kitchenData : forkData;

  return (
    <>
    {data.length > 0 ?
    <section className="galleryslider">
      <div className="container-fluid px-0">
        <h2 className="text-center mb-4">Visualizing Our Success</h2>
        <div className="imagesgallery">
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
                {data.map((item, index) => (
                  <SwiperSlide key={index} className="text-center"> 
                    <img
                      className="footergalleryOneToone"
                      src={item.media}
                      alt={`gallery-${index + 1}`}
                    />
                  </SwiperSlide>
                ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
    : "" }
    </>
  );
}
