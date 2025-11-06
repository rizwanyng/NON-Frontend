"use client";
import React, { useEffect, useState } from "react";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";
import moment from 'moment';

export default function KitchenGardenPlan() {
  const [orderData, setOrderData] = useState("");
  const [inclusionData, setInclusionData] = useState([]);


  useEffect(() => {
    handleGetOrder();
  }, []);

  const handleGetOrder = async () => {
    try {
      let resp = await FatechApi(Endpoints.KitchenGardenOrder);
      if (resp && resp.status == true) {
        setOrderData(resp?.data);
        setInclusionData(resp?.inclusions);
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
        id="kitchenGarden"
        role="tabpanel"
      >
        {orderData ? 
        <div class="plan-container">
          <div class="d-flex justify-content-between align-items-start flex-sm-row flex-column">
            <div className="w-75">
              <h4>{orderData?.kitchenGarden?.name}</h4>
              <p class="mb-0">{orderData?.kitchenGarden?.description}</p>
            </div>
            <div class="text-sm-end w-25">
              {/* <p class="text-danger mb-1">Plan Expires on : xx/xx/xxxx</p> */}
              <h5>
                ₹ {Math.round(orderData?.amount)} 
              </h5>
            </div>
          </div>
          <hr class="my-4" style={{ opacity: ".2" }} />
          <div class="row mb-3">
            {orderData?.quantity ? 
            <div class="col-12 d-flex align-items-sm-center white-space-nowrap mb-3 flex-sm-row flex-column">
              <label class="form-label fw-semibold min-w-130">Quantity :</label>
              <input
                type="text"
                class="form-control"
                readonly
                value={orderData?.quantity?.name}
              />
            </div>
            : "" }
            {orderData?.service ? 
            <div class="col-12 d-flex align-items-md-center white-space-nowrap mb-3 flex-sm-row flex-column">
              <label class="form-label fw-semibold min-w-130">
                Service:
              </label>
              <input
                type="text"
                class="form-control"
                readonly
                value={orderData?.service?.name}
              />
            </div>
            : "" }

            {orderData?.timing ? 
            <div class="col-12 d-flex align-items-md-center white-space-nowrap mb-3 flex-sm-row flex-column">
              <label class="form-label fw-semibold min-w-130">
                Timing:
              </label>
              <input
                type="text"
                class="form-control"
                readonly
                value={orderData?.timing?.name}
              />
            </div>
            : "" }

            {orderData?.area ? 
            <div class="col-12 d-flex align-items-md-center white-space-nowrap flex-sm-row flex-column">
              <label class="form-label fw-semibold min-w-130">
                Area:
              </label>
              <input
                type="text"
                class="form-control"
                readonly
                value={orderData?.area?.name}
              />
            </div>
            : "" }

          </div>

          <hr class="my-4" style={{ opacity: ".2" }} />

          <div class="row mb-4 pb-2">
            <div class="col-md-6 mb-md-0 mb-3">
              <h6 class="fw-medium">Material Included:</h6>
              <span dangerouslySetInnerHTML={{ __html: inclusionData?.inclusions }}>

              </span>
            </div>

            <div class="col-md-6 mb-md-0 mb-3">
              <h6 class="fw-medium">Service Information:</h6>
              <span dangerouslySetInnerHTML={{ __html: inclusionData?.serviceInformation }}>

              </span>
            </div>
            <div class="col-md-12 mb-md-0 mb-3">
             
              <span dangerouslySetInnerHTML={{ __html: inclusionData?.productInformation }}>

              </span>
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
                  Placed On : <span class="profilebtns"> {moment(orderData?.created_at).format('DD MMMM, YYYY')}</span>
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
        : "No Order Found" }
      </div>
    </>
  );
}
