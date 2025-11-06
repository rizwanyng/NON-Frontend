"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CheckoutSummary from "../checkout/CheckoutSummary";
import KitchenGardenCheckoutSummary from "../checkout/KitchenGardenCheckoutSummary";
import Header from "../layouts/Header/page";
import Footer from "../layouts/Footer/page";
import HumburgerMenu from "../component/humbugerMenu/page";
import ToastMessage from "../Utils/ToastMessage";
import { FatechApi } from "../API/FatechApi";
import { Endpoints } from "../API/Endpoints";

export default function ThankYou() {
  const [selectedPlan, setSelectedPlan] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [couponCodeData, setCouponCodeData] = useState("");

  // State management for form fields
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [apartment, setApartment] = useState("");

  //Get orderId from props comes another page

  const router = useRouter();
  var token = null;
  var user = null;
  var stored = null;
  var userAddress = null;
  var selectedDurationPlanstored = null;
  var orderId = null;

  var selectedPlanType = null;
  var kichenGardenPlan = null;
  var priceData = null;

  if (typeof window !== "undefined" && window.localStorage) {
    token = localStorage.getItem("token");
    user = JSON.parse(localStorage.getItem("user"));
    // Check if userAddress is stored in localStorage
    stored = localStorage.getItem("selectedSubscriptionPlan");
    userAddress = localStorage.getItem("userAddress");
    selectedDurationPlanstored = localStorage.getItem("selectedDurationPlan");
    orderId = localStorage.getItem("orderId");

    kichenGardenPlan = JSON.parse(
      localStorage.getItem("selectedKitchenGardenPlan")
    );
    priceData = JSON.parse(
      localStorage.getItem("priceData")
    );
    selectedPlanType = localStorage.getItem("selectedPlanType");
  }
  useEffect(() => {
    if (stored) {
      setSelectedPlan(JSON.parse(stored));
    }
    if (selectedDurationPlanstored) {
      setSelectedDuration(JSON.parse(selectedDurationPlanstored));
    }
    if (!token) {
      ToastMessage.Error("Please login to continue");
      router.push("/login");
      return;
    }
    if(selectedPlanType == "kitchenGarden"){
      if (kichenGardenPlan) {
        setSelectedPlan(kichenGardenPlan);
      }
      if (priceData) {
        setSelectedDuration(priceData);
      }
    }else{
      if (!stored || !selectedDurationPlanstored) {
        ToastMessage.Error("Please select a plan and duration to proceed.");
        router.push("/");
        return;
      }
    }
    if (user) {
      setEmail(user.email || "");
    }

    handleGetDefaultAddress();
  }, []);

  const handleGetDefaultAddress = async() =>{
      try {
        let resp = await FatechApi(Endpoints.GetAddress + "-default" );
        if (resp && resp.status == true) {
          const addressData = resp.data;
          setFirstName(addressData.firstName || "");
          setLastName(addressData.lastName || "");
          setEmail(addressData.email || "");
          setPhone(addressData.phone || "");
          setCountry(addressData.country || "");
          setState(addressData.state || "");
          setCity(addressData.city || "");
          setAddress(addressData.address || "");
          setPinCode(addressData.pincode || "");
          setApartment(addressData.apartment || "");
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
    <>
      <Header />
      <main class="profilepage">
        <section class="checkoutherosection">
          <div class="container">
            <h1 class="text-center text-white">Thank You!</h1>
          </div>
        </section>

        <section class="checkoutmain">
          <div class="container-fluid">
            <div class="row">
              <div class="col-lg-6 px-0">
                <div class="leftcol">
                  <p class="mb-0 fw-semibold profilebtns">
                    ORDER ID : <span class="profilebtns">#{orderId}</span>
                  </p>
                  <h4>
                    Thank You ({firstName} {lastName})!
                  </h4>

                  <div class="row pt-4 profilebtns">
                    <div class="col-sm-6">
                      <span class="fs-20 fw-medium mb-2 d-inline-block">
                        Shipping Address
                      </span>
                      <ul class="ps-0 list-unstyled">
                        <li>Email: {email}</li>
                        <li>
                          Name: {firstName} {lastName}
                        </li>
                        <li>Phone: {phone}</li>
                        <li>Address: {address}</li>
                      </ul>
                    </div>
                    <div class="col-sm-6">
                      <span class="fs-20 fw-medium mb-2 d-inline-block"></span>
                      <ul class="ps-0 list-unstyled">
                        <li>Country: {country}</li>
                        <li>State: {state}</li>
                        <li>City: {city}</li>
                        <li>Pin Code: {pinCode}</li>
                        <li>Apartment: {apartment}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              {selectedPlanType == "kitchenGarden" ? (
                <div className="col-lg-6 px-0">
                  <div className="rightcol h-100">
                    <h4>Your Order Summary</h4>
                    <div className="plandetails pt-5">
                      <span className="fs-20 fw-medium">
                        Selected Plan Details:
                      </span>
                      <div>
                        <span className="fs-20 fw-medium">
                          {selectedPlan?.name}
                        </span>
                        <p className="mb-1">{selectedPlan?.description}</p>
                        <div className="price fs-24 fw-medium">
                          ₹{" "}
                          {Math.round(selectedDuration.amount)}
                        </div>
                      </div>
                    </div>
                    <div className="row pt-5">
                     {selectedDuration?.inclusions ? 
                      <div className="col-sm-6 broder-bottom">
                        <strong className="fs-20">Material Included</strong>
                        <div dangerouslySetInnerHTML={{ __html: selectedDuration?.inclusions }}>
                          </div>
                       
                      </div>
                      : ""}
                      {selectedDuration?.serviceInformation ? 
                      <div className="col-sm-6 broder-bottom">
                        <strong className="fs-20">Service Information</strong>
                          <div dangerouslySetInnerHTML={{ __html: selectedDuration?.serviceInformation }}></div>
                      </div>
                      : ""}
                       {selectedDuration?.productInformation ? 
                      <div className="col-sm-12 ">
                        <div dangerouslySetInnerHTML={{ __html: selectedDuration?.productInformation }}>
                          </div>
                      </div>
                       : ""}
                    </div>
                   

                    <div className="billdetails">
                      <KitchenGardenCheckoutSummary
                        {...{
                          selectedPlan: selectedDuration,
                          coupon: couponCodeData,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="col-lg-6 px-0">
                  <div className="rightcol h-100">
                    <h4>Your Order Summary</h4>
                    <div className="plandetails pt-5">
                      <span className="fs-20 fw-medium">
                        Selected Plan Details:
                      </span>
                      <div>
                        <span className="fs-20 fw-medium">
                          {selectedPlan?.name}
                        </span>
                        <p className="mb-1">{selectedPlan?.description}</p>
                        <div className="price fs-24 fw-medium">
                          ₹{" "}
                          {selectedDuration
                            ? Math.round(selectedDuration?.amount)
                            : selectedPlan?.prices?.length > 0 &&
                              Math.round(selectedPlan?.prices[0]?.amount)}
                          {/* /
                          <span className="fs-14">
                            {selectedDuration
                              ? selectedDuration?.duration?.name
                              : selectedPlan?.prices?.length > 0 &&
                                selectedPlan?.prices[0]?.duration?.name}
                          </span> */}
                        </div>
                      </div>
                    </div>
                    <div className="row pt-5">
                      <div className="col-sm-6">
                        <strong className="fs-20">What’s Included</strong>
                        {selectedDuration ? (
                          <ul className="ps-3">
                            {selectedDuration?.subscription_inclusions.map(
                              (includeitem, includeindex) => {
                                return (
                                  <li key={includeindex}>
                                    {includeitem.name} - {includeitem.qty}
                                  </li>
                                );
                              }
                            )}
                          </ul>
                        ) : (
                          <ul className="ps-3">
                            {selectedPlan?.prices?.length > 0 &&
                              selectedPlan?.prices[0]?.subscription_inclusions.map(
                                (includeitem, includeindex) => {
                                  return (
                                    <li key={includeindex}>
                                      {includeitem.name} - {includeitem.qty}
                                    </li>
                                  );
                                }
                              )}
                          </ul>
                        )}
                      </div>
                      <div className="col-sm-6">
                        <strong className="fs-20">Delivery Information</strong>
                        <ul className="ps-3">
                          <li>Scheduled delivery</li>
                          <li>Eco-friendly packaging</li>
                        </ul>
                      </div>
                    </div>
                    <div className="discountwr pt-4 d-flex align-items-center gap-2">
                     
                   
                    </div>

                    <div className="billdetails">
                      <CheckoutSummary
                        {...{
                          selectedDuration: selectedDuration,
                          coupon: couponCodeData,
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <HumburgerMenu />
      </main>
      <Footer />
    </>
  );
}
// This component displays a thank you message after a form submission
// and provides a link to return to the home page.
