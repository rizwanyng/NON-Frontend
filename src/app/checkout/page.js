"use client";
import React, { useEffect, useState } from "react";
import Header from "../layouts/Header/page";
import { FatechApi } from "../API/FatechApi";
import { CommonAPi } from "../API/CommonApi";
import { Endpoints } from "../API/Endpoints";
import ToastMessage from "../Utils/ToastMessage";
import CheckoutSummary from "./CheckoutSummary";
import KitchenGardenCheckoutSummary from "./KitchenGardenCheckoutSummary";
import { useRouter } from "next/navigation";
import HumbugerMenu from "../component/humbugerMenu/page";

export default function Checkout() {
  const [selectedPlan, setSelectedPlan] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [couponCodeData, setCouponCodeData] = useState("");
  // State management for form fields
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subscribeNews, setSubscribeNews] = useState(false);
  const [country, setCountry] = useState("India");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [apartment, setApartment] = useState("");
  const [type, setType] = useState("Home");
  const [rememberMe, setRememberMe] = useState(false);
  const router = useRouter();
  var token = null;
  var user = null;
  var stored = null;
  var userAddress = null;
  var selectedDurationPlanstored = null;
  var selectedPlanType = null;
  var kichenGardenPlan = null;
  var priceData = null;

  if (typeof window !== "undefined" && window.localStorage) {
    token = localStorage.getItem("token");
    user = JSON.parse(localStorage.getItem("user"));
    stored = localStorage.getItem("selectedSubscriptionPlan");
    kichenGardenPlan = JSON.parse(
      localStorage.getItem("selectedKitchenGardenPlan")
    );
    priceData = JSON.parse(
      localStorage.getItem("priceData")
    );
    userAddress = localStorage.getItem("userAddress");
    selectedDurationPlanstored = localStorage.getItem("selectedDurationPlan");
    selectedPlanType = localStorage.getItem("selectedPlanType");
  }
  useEffect(() => {
    if (stored) {
      setSelectedPlan(JSON.parse(stored));
    }
    
    if (selectedDurationPlanstored) {
      setSelectedDuration(JSON.parse(selectedDurationPlanstored));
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

    if (!token) {
      ToastMessage.Error("Please login to continue");
      router.push("/login");
      return;
    }
    
    if (user) {
      setEmail(user.email || "");
    }
    // Check if userAddress is stored in localStorage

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
          setType(addressData.type || "");
        } else {
          ToastMessage.Error(resp.message);
        }
      } catch (e) {
        if (e && e.response && e.response.data && e.response.data.message) {
          ToastMessage.Error(e.response.data.message);
        }
      }
  }

  const handleApplyCoupan = async () => {
    try {
      let resp = await FatechApi(Endpoints.ApplyCoupan + "/" + couponCode);
      if (resp && resp.status == true) {
        setCouponCodeData(resp.data);
        ToastMessage.Success(resp.message);
      } else {
        ToastMessage.Error(resp.message);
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

  // List of all Indian states and union territories
  const indianStates = [
    // "Andhra Pradesh",
    // "Arunachal Pradesh",
    // "Assam",
    // "Bihar",
    // "Chhattisgarh",
    "Delhi",
    // "Goa",
    // "Gujarat",
    "Haryana",
    // "Himachal Pradesh",
    // "Jharkhand",
    // "Karnataka",
    // "Kerala",
    // "Madhya Pradesh",
    // "Maharashtra",
    // "Manipur",
    // "Meghalaya",
    // "Mizoram",
    // "Nagaland",
    // "Odisha",
    // "Punjab",
    // "Rajasthan",
    // "Sikkim",
    // "Tamil Nadu",
    // "Telangana",
    // "Tripura",
    "Uttar Pradesh",
    // "Uttarakhand",
    // "West Bengal",
    // "Andaman and Nicobar Islands",
    // "Chandigarh",
    // "Dadra and Nagar Haveli and Daman and Diu",
    // "Jammu and Kashmir",
    // "Ladakh",
    // "Lakshadweep",
    // "Puducherry",
  ];

  // Add loading state for Pay Now button
  const [isPaying, setIsPaying] = useState(false);

  // Update handlePayment to use loading state
  const handlePayment = async () => {
    if (isPaying) return; // Prevent multiple clicks
    if (!email || !phone) {
      ToastMessage.Error("Please fill in all required fields.");
      return;
    }
    setIsPaying(true);
    var baseAmount = 0;
    if(selectedPlanType == "kitchenGarden"){
      baseAmount = selectedDuration.amount
          ? selectedDuration.amount
          : selectedPlan.prices.length > 0 && selectedPlan.prices[0].amount;
    }else{
      baseAmount = selectedDuration.amount
          ? selectedDuration.amount
          : selectedPlan.prices.length > 0 && selectedPlan.prices[0].amount;
    }
   

    let discountAmount = 0;
    const coupon = couponCodeData || null;

    if (coupon) {
      if (coupon.type === "Flat") {
        discountAmount = Number(coupon.value);
      } else if (coupon.type === "Percentage") {
        discountAmount = (baseAmount * Number(coupon.value)) / 100;
      }
    }
    if (discountAmount > baseAmount) {
      ToastMessage.Error("Discount cannot be greater than the total amount.");
      setIsPaying(false);
      return;
    }

    // Ensure discountAmount is not negative
    discountAmount = Math.max(discountAmount, 0);
    const finalTotal = baseAmount - discountAmount;
    var paymentData = {};
    var plantype = "";
    if(selectedPlanType == "kitchenGarden"){
      plantype = "kitchenGarden";
      paymentData = {
            type :"kitchenGarden",
            firstName: firstName,
            lastName: lastName,
            email: email,
            country: country,
            state: state,
            city: city,
            address: address,
            pincode: pinCode,
            phone: phone,
            newsletter: subscribeNews,
            apartment: apartment,
            planId: selectedPlan?.id,
            quantityId: selectedDuration?.quantityId,
            serviceId: selectedDuration?.serviceId,
            timingId: selectedDuration?.timingId,
            areaId: selectedDuration?.areaId,
            amount: finalTotal,
            couponCode: couponCode,
          };
    }else{
       plantype = "formtofork";

        paymentData = {
          type :"formtofork",
          firstName: firstName,
          lastName: lastName,
          email: email,
          country: country,
          state: state,
          city: city,
          address: address,
          pincode: pinCode,
          phone: phone,
          newsletter: subscribeNews,
          apartment: apartment,
          familyId: selectedDuration.sizeId,
          subscriptionId: selectedPlan.id,
          durationId: selectedDuration.durationId,
          amount: finalTotal,
          couponCode: couponCode,
        };
    }

    try {
      let resp = await CommonAPi(Endpoints.createOrder, paymentData);
      if (resp && resp.status === true) {
        // ToastMessage.Success(resp.message);
        const options = {
          key: resp.razorpayKeyId,
          amount: resp.amount * 100,
          currency: resp.currency,
          name: "Natural Or Nothing",
          description: "Payment for Order",
          image: "assets/images/logo.png",
          order_id: resp.razorpayOrderId,
          handler: function (response) {
            const paymentVerificationData = {
              orderId: resp.orderId, // Use the correct order ID from the Razorpay options
              razorpayPaymentId: response.razorpay_payment_id,
              plantype:plantype
            };

            CommonAPi(Endpoints.verifyPayment, paymentVerificationData)
              .then((verificationResp) => {
                if (verificationResp?.success === true) {
                  // Show success message
                  ToastMessage.Success(
                    verificationResp.message || "Payment verified successfully."
                  );
                  // Redirect to thankyou page with orderId in props
                  localStorage.setItem("orderId", resp.orderId);
                  router.push("/thank-you");
                } else {
                  ToastMessage.Error(
                    verificationResp.message || "Payment verification failed."
                  );
                }
              })
              .catch((error) => {
                console.error("Verification Error:", error);
                ToastMessage.Error(
                  "Something went wrong during payment verification."
                );
              });
          },
          prefill: {
            name: `${firstName} ${lastName}`,
            email: email,
            contact: phone,
          },
          notes: {
            address: address,
          },
          theme: {
            color: "#F37254",
          },
        };
        const razorpay = new window.Razorpay(options);
        razorpay.open();
      } else {
        ToastMessage.Error(resp.message);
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
} finally {
      setIsPaying(false);
    }
  };

  return (
    <>
      <Header />
      <main>
        <section className="checkoutherosection">
          <div className="container">
            <h1 className="text-center text-white">Checkout</h1>
          </div>
        </section>

        <section className="checkoutmain">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-6 px-0">
                <div className="leftcol">
                  <div className="contact mt-4">
                    <h5 className="text-black">Contact</h5>
                    <div className="mb-3">
                      <input
                        type="email"
                        className="form-control checkout-input-border-color"
                        id="emailcontroll"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        type="text"
                        className="form-control checkout-input-border-color"
                        id="phonecontroll"
                        maxLength={10}
                        pattern="[0-9]{10}"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, ""); // remove non-digits
                          if (value.length <= 10) {
                            setPhone(value);
                          }
                        }}
                        required
                      />
                    </div>
                    <div className="form-check d-flex justify-content-start">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="form1Example3"
                        checked={subscribeNews}
                        onChange={() => setSubscribeNews(!subscribeNews)}
                      />
                      <label
                        className="form-check-label text-black ms-2"
                        htmlFor="form1Example3"
                      >
                        Receive updates and exclusive offers via email
                      </label>
                    </div>
                  </div>
                  <div className="delivery mt-4">
                    <h5 className="text-black">Delivery</h5>
                    <div className="countryBox mb-3 position-relative">
                      <label
                        htmlFor="countrySelect"
                        className="form-label position-absolute mb-0"
                      >
                        Country/region
                      </label>
                      <select
                        className="form-select custom-select-box"
                        id="countrySelect"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        required
                      >
                        <option value={""}>Select Country</option>
                        <option value={"India"} >India</option>
                      </select>
                    </div>
                    <div className="row">
                      <div className="mb-3 col-6">
                        <input
                          type="text"
                          className="form-control checkout-input-border-color"
                          id="namecontroll"
                          placeholder="First name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="mb-3 col-6">
                        <input
                          type="text"
                          className="form-control checkout-input-border-color"
                          id="lastnamecontroll"
                          placeholder="Last name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="mb-3 col-12">
                      <input
                        type="text"
                        className="form-control checkout-input-border-color"
                        id="addresscontroll"
                        placeholder="Address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3 col-12">
                      <input
                        type="text"
                        className="form-control checkout-input-border-color"
                        id="addresscontroll2"
                        placeholder=" apartment, suite, etc. (optional)"
                        value={apartment}
                        onChange={(e) => setApartment(e.target.value)}
                      />
                    </div>
                    <div className="row">
                      <div className="col-lg-4 col-md-6">
                        <input
                          type="text"
                          className="form-control checkout-input-border-color"
                          id="citycontroll"
                          placeholder="City"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-lg-4 col-md-6">
                        <div className="countryBox mb-3 position-relative">
                          <label
                            htmlFor="stateSelect"
                            className="form-label position-absolute mb-0"
                          >
                            State
                          </label>
                          <select
                            className="form-select custom-select-box"
                            id="stateSelect"
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                            required
                          >
                            <option value="">Select State</option>
                            {indianStates.map((stateName) => (
                              <option key={stateName} value={stateName}>
                                {stateName}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="col-lg-4 col-md-6">
                        <input
                          type="text"
                          className="form-control checkout-input-border-color"
                          id="pinCodecontroll"
                          placeholder="Pin Code"
                          value={pinCode}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, ""); // remove non-digits
                            if (value.length <= 6) {
                              setPinCode(value);
                            }
                          }}
                          maxLength={6}
                          pattern="\d{6}"
                          required
                        />
                      </div>
                    </div>
                          
                  <div className="mb-3 col-12">
                    <div className="d-flex gap-3">
                      <div className="form-check form-check-inline">
                        <input
                          type="radio"
                          name="addressType"
                          id="home"
                          value="Home"
                          checked={type === "Home"}
                          onChange={() => setType("Home")}
                          className="form-check-input checkout-check-box"
                        />
                        <label className="form-check-label" htmlFor="home">
                          Home
                        </label>
                      </div>
                      <div className="form-check form-check-inline">
                        <input
                          type="radio"
                          name="addressType"
                          id="work"
                          value="Work"
                          checked={type === "Work"}
                          onChange={() => setType("Work")}
                          className="form-check-input checkout-check-box"
                        />
                        <label className="form-check-label" htmlFor="work">
                          Work
                        </label>
                      </div>
                      <div className="form-check form-check-inline">
                        <input
                          type="radio"
                          name="addressType"
                          id="Other"
                          value="Other"
                          checked={type === "Other"}
                          onChange={() => setType("Other")}
                          className="form-check-input checkout-check-box"
                        />
                        <label className="form-check-label" htmlFor="Other">
                        Other
                        </label>
                      </div>
                    </div>
                  </div>


                  </div>
               
                  <button
                    type="button"
                    onClick={handlePayment}
                    className="btn paynowBtn"
                    disabled={isPaying}
                  >
                    {isPaying ? "Processing..." : "Pay Now"}
                  </button>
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
                    <div className="discountwr pt-4 d-flex align-items-center gap-2">
                      <div className="discount-input">
                        <input
                          type="text"
                          className="form-control checkout-input-border-color"
                          id="discountCodeInput"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="Discount code"
                        />
                      </div>
                      <button
                        onClick={handleApplyCoupan}
                        className="btn discountbtn"
                        type="button"
                      >
                        Apply
                      </button>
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
                      <div className="discount-input">
                        <input
                          type="text"
                          className="form-control checkout-input-border-color"
                          id="discountCodeInput"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="Discount code"
                        />
                      </div>
                      <button
                        onClick={handleApplyCoupan}
                        className="btn discountbtn"
                        type="button"
                      >
                        Apply
                      </button>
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
        <HumbugerMenu />
      </main>
    </>
  );
}
