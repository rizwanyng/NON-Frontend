"use client";
import React, { useEffect, useState } from "react";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";
import ExpiryInfo from "./ExpiryInfo";
import moment from 'moment';

export default function PurchasePlan() {
  const [orderData, setOrderData] = useState("");
  const [inclusionData, setInclusionData] = useState([]);


  useEffect(() => {
    handleGetOrder();
  }, []);

  const handleGetOrder = async () => {
    try {
      let resp = await FatechApi(Endpoints.Order);
      if (resp && resp.status == true) {
        setOrderData(resp?.data?.order);
        setInclusionData(resp?.data?.subscription_inclusion);
      }
      1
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
      console.log("Something went wrong. Please try again.");
    }
  } else {
    console.log("Something went wrong. Please try again.");
  }
}
  };

  return (
    <>
      <div
        class="tab-pane fade p-30-40 border-profile-1 profiletabs-penel"
        id="mysubscription"
        role="tabpanel"
      >
        {orderData ? 
        <div class="plan-container">
          <div class="d-flex justify-content-between align-items-start flex-sm-row flex-column">
            <div className="w-md-50">
              <h4>{orderData?.subscription?.name}</h4>
              <p class="mb-0">{orderData?.subscription?.description}</p>
            </div>
            <div class="text-sm-end w-md-50 mt-md-0 mt-3">
              <p class="text-danger mb-1 text-nowrap d-inline-block">Plan Expires on : <span className="d-inline-block"> <ExpiryInfo expiryDate={orderData?.expireDate} /></span></p>
              <h5 className="text-nowrap">
                ₹ {Math.round(orderData?.amount)} <span class="fs-18">/{orderData?.duration?.name}</span>
              </h5>
            </div>
          </div>
          <hr class="my-4" style={{ opacity: ".2" }} />
          <div class="row mb-3">
            <div class="col-12 d-flex align-items-sm-center white-space-nowrap mb-3 flex-sm-row flex-column">
              <label class="form-label fw-semibold min-w-130">Duration :</label>
              <input
                type="text"
                class="form-control"
                readonly
                value={orderData?.duration?.name}
              />
            </div>
            <div class="col-12 d-flex align-items-md-center white-space-nowrap flex-sm-row flex-column">
              <label class="form-label fw-semibold min-w-130">
                Family Size :
              </label>
              <input
                type="text"
                class="form-control"
                readonly
                value={orderData?.family?.name}
              />
            </div>
          </div>

          <hr class="my-4" style={{ opacity: ".2" }} />

          <div class="row mb-4 pb-2">
            <div class="col-md-6 mb-md-0 mb-3">
              <h6 class="fw-medium">What’s Included</h6>
              <ul class="mb-0">
                {inclusionData.map((item, index)=>{
                  return(
                      <li key={index}>{item?.name} - {item?.qty}</li>
                  )
                })}
               
               
              </ul>
            </div>
            <div class="col-md-6">
              <h6 class="fw-medium">Delivery Information</h6>
              <ul class="mb-0">
                <li>Scheduled delivery</li>
                <li>Eco-friendly packaging</li>
              </ul>
            </div>
          </div>

          <hr class="my-4" style={{ opacity: ".2" }} />

          <div class="mb-2">
            <h6 class="fw-medium">Order Details</h6>
            <div class="row mb-3">
              <div class="col-md-6">
                <p class="mb-0 fw-semibold">
                  ORDER ID : <span class="profilebtns">#{orderData?.orderId}</span>
                </p>
                <p class="fs-14 mb-0 Lh-14">
                  Placed On : <span class="profilebtns"> {moment(orderData?.created_at).format('DD MMMM, YYYY')} </span>
                  {/* Arriving : <span class="profilebtns"> 16 April, 2025</span> */}
                </p>
              </div>
              <div class="col-md-6 text-md-end mt-md-0 mt-3">
                <p class="mb-0 profilebtns fw-semibold">
                  TRANSACTION ID : <span>#{orderData?.paymentId} </span>
                </p>
                <p class="fs-14 mb-0 Lh-14">
                  Transaction Date/Time :{" "}
                  <span class="profilebtns"> {moment(orderData?.created_at).format('DD MMMM, YYYY hh:mm A')}</span>
                </p>
              </div>
            </div>
          </div>

          {/* <div class="my-2">
            <p class=" fw-semibold mb-1">
              Payment Method :{" "}
              <span class="fw-semibold">Card/UPI/NetBanking</span>
            </p>
          </div> */}
        </div>
        : "No Subscription Plan Has Purchase" }

      </div>
    </>
  );
}
