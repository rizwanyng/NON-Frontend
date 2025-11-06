"use client";
import React, { useState, useEffect } from "react";
import { CommonAPi } from "../API/CommonApi";
import { FatechApi } from "../API/FatechApi";
import { Endpoints } from "../API/Endpoints";
import ToastMessage from "../Utils/ToastMessage";
import Header from "../layouts/Header/page";
// import required module
import Counter from "../component/counter/page";
import HumbugerMenu from "../component/humbugerMenu/page";
import Footer from "../layouts/Footer/page";
import Faq from "../component/Faq/page";
import Gellery from "../component/gellery/page";
import Testimonial from "../component/testimonial/page";
import KitchenGardenPlan from "../component/kitchenGardenPlan/index";
import KitchenGellery from "../component/kitchen-gellery/page";


export default function KitchenGarden() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [modelShow, setModelShow] = useState(false);
  const [cmsData, setCmsData] = useState(null);
  const [experienceFirstData, setExperienceFirstData] = useState([]);
  const [experienceSecondData, setExperienceSecondData] = useState([]);
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    let data = {
      name: name,
      email: email,
      phone: mobile,
      location: location,
      message: message,
    };

    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) {
      ToastMessage.Error("Please enter a valid email address.");
      return false;
    }

    try {
      let resp = await CommonAPi(Endpoints.CreateConsultation, data);

      if (resp && resp.status == true) {
        setName("");
        setEmail("");
        setMobile("");
        setLocation("");
        setMessage("");
        setModelShow(false);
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
  useEffect(() => {
    GetExperience("kitchen-garden", "first");
    GetExperience("kitchen-garden", "second");
    GetCmsData();
  }, []);

  const GetExperience = async (page, section) => {
    let data = {
      page,
      section,
    };
    try {
      const response = await CommonAPi(Endpoints.Experience, data);
      if (response && response.status == true) {
        if (section == "first") {
          setExperienceFirstData(response?.data);
        } else {
          setExperienceSecondData(response?.data);
        }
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

   const GetCmsData = async () => {
    try {
      const response = await FatechApi(Endpoints.GetKitchenGardenCMS);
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

  return (
    <>
      <Header />
      <main className="subscriptionPage">
        <section className="checkoutherosection">
          <div className="container">
            <h1 className="text-center text-white">{cmsData?.bannerTitle}</h1>
            <p className="maxw-550 mx-auto text-white text-center">
              {cmsData?.bannerDescription}
            </p>
          </div>
        </section>
        {experienceFirstData.length > 0 ? (
          <section class="IFTSection">
            <div class="container">
              <div class="row">
                <div class="col-12 text-center mb-4">
                  <h2> {cmsData?.howItWorksTitle}</h2>
                </div>
              </div>
              <div class="row d-flex align-items-stretch">
                {experienceFirstData.map((item, index) => {
                  return (
                    <div
                      class="col-lg-4 col-md-6 text-center mb-4 d-flex"
                      key={index}
                    >
                      <div class="contentBox h-100">
                        <div class="iconWr mb-3">
                          <img src={item?.image} alt="Book Your Setup" />
                        </div>
                        <div class="box-title fw-medium mb-1">
                          {item?.title}
                        </div>
                        <p class="fs-14 Lh-20 mb-0">{item?.description}</p>
                      </div>
                    </div>
                  );
                })}

                {/* <div class="col-lg-4 col-md-6 text-center mb-4 d-flex">
                <div class="contentBox h-100">
                  <div class="iconWr mb-3">
                    <img
                      src="../assets/images/kitchen-garden/install.png"
                      alt="We Install & Maintain"
                    />
                  </div>
                  <div class="box-title fw-medium mb-1">
                    We Install & Maintain
                  </div>
                  <p class="fs-14 Lh-20 mb-0">
                    From grow bags to bio-inputs, we handle everything to get
                    your garden thriving.
                  </p>
                </div>
              </div>
              <div class="col-lg-4 col-md-6 text-center mb-4 d-flex">
                <div class="contentBox h-100">
                  <div class="iconWr mb-3">
                    <img
                      src="../assets/images/kitchen-garden/grow-harvest.png"
                      alt="field"
                    />
                  </div>
                  <div class="box-title fw-medium mb-1">
                    Grow & Harvest at Home
                  </div>
                  <p class="fs-14 Lh-20 mb-0">
                    Enjoy the joy of harvesting your own chemical-free, seasonal
                    produce
                  </p>
                </div>
              </div> */}
              </div>
            </div>
          </section>
        ) : (
          ""
        )}

        {experienceSecondData.length > 0 ? (
          <section class="homegrownGoodnessSection pt-5">
            <div class="container">
              <div class="row">
                <div class="col-12 text-center mb-4">
                  <h2>{cmsData?.homegrownTitle}</h2>
                  <p class="fs-24">
                  {cmsData?.homegrownDescription}
                  </p>
                </div>
              </div>
              <div class="row">
                {experienceSecondData.map((item, index) => {
                  return (
                    <div class="col-lg-4 col-md-6 text-center mb-4" key={index}>
                      <div class="contentBox homegrown-box-com homegrown-box-1">
                        <div class="iconWr mb-3">
                          <img src={item?.image} alt="home" />
                        </div>
                        <div class="box-title fw-medium mb-1">
                          {item?.title}
                        </div>
                        <p class="fs-14 Lh-20 mb-0">{item?.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div class="text-center">
                <button
                  type="button"
                  class="sendBtnBg poppins-font mx-auto"
                  // data-bs-toggle="modal"
                  // data-bs-target="#consultationModel"
                  onClick={() => {
                    setModelShow(true);
                  }}
                >
                  Book Consultation
                </button>
              </div>
            </div>
          </section>
        ) : (
          ""
        )}

        <KitchenGardenPlan  cmsData={cmsData}/>

        <section class="homegrownGoodnessSection">
          <div class="container">
            <div class="row">
              <div class="col-12 text-center mb-4">
                <h2>Know the Difference</h2>
              </div>
            </div>
            <div class="row row-gap-4">
              <div class="col-md-6 px-2">
                <div class="bg-primary-08 twoslide-wr">
                  <div class="twoslide twoslide-1">
                    <KitchenGellery section={"First"} />
                  </div>
                  <div class="bottom mt-1">
                    <h5 class="text-center">{cmsData?.terraceTitle}</h5>
                    <p dangerouslySetInnerHTML={{ __html: cmsData?.terraceDescription }}>

                    </p>
                   
                  </div>
                </div>
              </div>
              <div class="col-md-6 px-1">
                <div class="bg-primary-08 twoslide-wr">
                  <div class="twoslide twoslide-2">
                    <KitchenGellery section={"Second"} />
                  </div>
                  <div class="bottom mt-1">
                    <h5 class="text-center">{cmsData?.landBasedTitle}</h5>
                     <p dangerouslySetInnerHTML={{ __html: cmsData?.landBasedDescription }}>

                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Faq  pageType={"kitchen-garden"} cmsData={cmsData}/>

        {/* <WhyChoose pageType="kitchen-garden"/> */}
        <Gellery pageType="kitchen-garden" cmsData={cmsData}/>

        <Counter pageType="kitchen-garden" />

        <Testimonial pageType="kitchen-garden" cmsData={cmsData} />
        <HumbugerMenu />
      </main>

      <Footer />

      <div
        class={`modal fade ${modelShow ? "show" : ""}`}
        id="consultationModel"
        tabindex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
        style={{ display: modelShow ? "block" : "none" }}
      >
        <div class="modal-dialog modal-lg ">
          <div class="modal-content">
            <div class="modal-header">
              <h1 class="modal-title fs-5" id="exampleModalLabel">
                Book Consultation
              </h1>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={() => {
                  setModelShow(false);
                }}
              ></button>
            </div>
            <div class="modal-body bookconsCTASection" id="bookconsCTASection">
              <div className="consultantForm maxw-870 mx-auto">
                <form onSubmit={handleSubmit} method="post">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <input
                        type="text"
                        className="form-control checkout-input-border-color"
                        id="namecontroll"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                        }}
                        placeholder="Name*"
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <input
                        type="number"
                        className="form-control checkout-input-border-color"
                        value={mobile}
                        onChange={(e) => {

                          const value = e.target.value;
                          if (value.length <= 10) {
                            setMobile(value);
                          }
                        
                        }}
                        id="phonecontroll"
                        placeholder="Phone Number"
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                        }}
                        className="form-control checkout-input-border-color"
                        id="emailcontroll"
                        placeholder="Email*"
                        pattern="^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$"
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <input
                        type="text"
                        className="form-control checkout-input-border-color"
                        value={location}
                        onChange={(e) => {
                          setLocation(e.target.value);
                        }}
                        id="locationcontroll"
                        placeholder="Location"
                        required
                      />
                    </div>
                    <div className="col-12 mb-3">
                      <textarea
                        className="form-control color-textarea-place"
                        id="Textarea1"
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                        }}
                        placeholder="Message"
                        required
                        rows="4"
                      ></textarea>
                    </div>
                  </div>
                  <div className="text-center mt-4">
                    <input
                      type="submit"
                      id="bookCCTABtn"
                      name="submit"
                      value="Send Message"
                      className="sendBtnBg Lexend-font"
                    />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
