"use client";
import React, { useEffect, useState } from "react";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";

export default function Counter({ pageType }) {
     const [data, setData] = useState([]);

    useEffect(() => {
        handleGetData();
    }, []);

    const handleGetData = async () => {
        try {
        let resp = await FatechApi(Endpoints.Counter + `/${pageType}`);
            if (resp && resp.status === true) {
                setData(resp.data);
            }
        } catch (e) {
            if (e && e.response && e.response.data && e.response.data.message) {
                ToastMessage.Error(e.response.data.message);
            }
        }
    };
  const Home = [
    {
      image: "assets/images/home/farmer.png",
      count: "150+",
      title: "Farmers Partnered",
    },
    {
      image: "assets/images/home/subscription_model.png",
      count: "800+",
      title: "Healthy Consumers",
    },
    {
      image: "assets/images/home/direct_from_farmer.png",
      count: "2.5+ Tons",
      title: "Tons Natural Produce",
    },
    {
      image: "assets/images/home/income_growth.png",
      count: "2.5X",
      title: "Farmer's Income Growth",
    },
  ];

  const subscribe = [
    {
      title: "Growing 15+ Seasoned Crops",
      image: "assets/images/fork/seasoned.png",
      count: "",
    },
    {
      title: "Serving 800+ Healthy Consumers",
      image: "assets/images/fork/healthy.png",
      count: "",
    },
    {
      title: "Delivery within 8 hours of Harvest",
      image: "assets/images/fork/harvested.png",
      count: "",
    },
  ];

  const dataToRender = pageType === "home" ? Home : subscribe;

  return (
    <>
    
    {data.length > 0 ?
    <section className="companyoverview stepsection mt-md-5 mb-5"> 
      <div className="container">
        <div className="row text-center stats-box">
          {data.map((item, index) => {
            const colLgClass =
              data.length === 4
                ? "col-lg-3 col-md-4 col-sm-6"
                : "col-lg-4 col-md-4 col-sm-6";
            return (
              <div
                key={index}
                className={`${colLgClass} stat-item mb-sm-4 mb-2 mb-lg-0 ${
                  index === dataToRender.length - 1 ? "border-0" : "mb-lg-0"
                }`}
              >
                <img
                  src={`${item.image}`}
                  className="count-images"
                  alt={item.title}
                />
                <div className="stat-text">
                  {item.title && <strong>{item.title}</strong>}
                  <span>{item.description}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
    : ""}
     </>
  );
}
