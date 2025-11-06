"use client";
import React, { useState } from "react";
import Footer from "../layouts/Footer/page";
import Header from "../layouts/Header/page";
import HumbugerMenu from "../component/humbugerMenu/page";
import Counter from "../component/counter/page";
import { useSearchParams } from "next/navigation";
import { CommonAPi } from "../API/CommonApi";
import { Endpoints } from "../API/Endpoints";
import ToastMessage from "../Utils/ToastMessage";

export default function EnquireCustomer() {
  const searchParams = useSearchParams();
  const ActiveTab = searchParams.get("name") || "customer";
  const [fullName, setFullName] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  // const [fullName, setFullName] = useState("");
  const [villageDistrict, setVillageDistrict] = useState("");
  // const [phone, setPhone] = useState("");
  const [crops, setCrops] = useState("");
  const [landSize, setLandSize] = useState("");
  const [usingChemicals, setUsingChemicals] = useState("");
  const [supportNeeded, setSupportNeeded] = useState("");

  const [location, setLocation] = useState("");
  const [trialType, setTrialType] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [interestReason, setInterestReason] = useState("");

  const [organizationName, setOrganizationName] = useState("");
  const [designation, setDesignation] = useState("");
  const [collaborationInterest, setCollaborationInterest] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formValues = {
      fullName,
      city,
      email,
      phone,
      message,
    };
    try {
      let resp = await CommonAPi(Endpoints.Customer, formValues);
      if (resp && resp.status === true) {
        ToastMessage.Success("15 Subscriptions in waiting! We will get back to you shortly!");
        // Handle successful response
        // Reset form fields
        setFullName("");
        setCity("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        ToastMessage.Error(resp.message);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleFarmerSubmit = async (e) => {
    e.preventDefault();
    const formValues = {
      fullName,
      villageDistrict,
      phoneNumber: phone,
      crops,
      landSize,
      usingChemicals,
      supportNeeded,
    };

    try {
      let resp = await CommonAPi(Endpoints.Farmer, formValues);
      if (resp && resp.status === true) {
        ToastMessage.Success(resp.message);
        // Reset form
        setFullName("");
        setVillageDistrict("");
        setPhone("");
        setCrops("");
        setLandSize("");
        setUsingChemicals("");
        setSupportNeeded("");
      } else {
        ToastMessage.Error(resp.message);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleParivartanSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      fullName,
      location,
      trialType,
      phoneNumber,
      interestReason,
    };

    try {
      let resp = await CommonAPi(Endpoints.Parivartan, formData);
      if (resp && resp.status === true) {
        ToastMessage.Success(resp.message);
        setFullName("");
        setLocation("");
        setTrialType("");
        setPhoneNumber("");
        setInterestReason("");
      } else {
        ToastMessage.Error(resp.message);
      }
    } catch (error) {
      console.error("Submission Error:", error);
    }
  };

  const handleCollaborateSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      fullName,
      organizationName,
      designation,
      email,
      phoneNumber,
      collaborationInterest,
    };

    try {
      let resp = await CommonAPi(Endpoints.Collaborate, formData);
      if (resp && resp.status === true) {
        ToastMessage.Success(resp.message);
        setFullName("");
        setOrganizationName("");
        setDesignation("");
        setEmail("");
        setPhoneNumber("");
        setCollaborationInterest("");
      } else {
        ToastMessage.Error(resp.message);
      }
    } catch (error) {
      console.error("Submission Error:", error);
    }
  };
  return (
    <>
      <Header />
      <main>
        <section class="about-herosection about-herosection-noSpacing">
          <video autoPlay="true" muted loop playsinline class="bg-video">
            <source
              src="assets/videos/enquiry-banner-video.mp4"
              type="video/mp4"
            />
          </video>
          {/* <div class="overlay"></div> */}
        </section>

        <section class="grow-together py-50">
          <div class="container">
            <div class="row">
              <div class="col-12">
                <h1>We’re Listening. Let’s Grow Together.</h1>
                <p>
                  Whether you’re a health-conscious consumer curious about
                  naturally grown food, a kitchen garden enthusiast, or someone
                  simply tired of chemical-laced produce - we’re here for your
                  questions, thoughts, and ideas.
                </p>
                <p>
                  If you’re a farmer looking to transform your practice, or a
                  brand that believes in sustainability, you’re already part of
                  the change we’re creating through Project Parivartan.
                </p>
                <p class="mb-0">
                  Whatever brings you here, let’s start the conversation.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="enquiry-sectionwr pb-4">
          <div class="container">
            <div class="tabswrapper">
              <ul
                class="nav nav-tabs justify-content-start mb-4 gap-3 flex-wrap border-0"
                id="planTabs"
                role="tablist"
              >
                <li class="nav-item flex-1" role="presentation">
                  <button
                    class={
                      ActiveTab === "customer"
                        ? "nav-link w-100 active"
                        : "nav-link w-100"
                    }
                    id="customer-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#customer"
                    type="button"
                    role="tab"
                  >
                    <span class="fw-medium fs-20 white-space-nowrap">
                      I am a Customer
                    </span>
                  </button>
                </li>
                <li class="nav-item flex-1" role="presentation">
                  <button
                    class={
                      ActiveTab === "Farmer"
                        ? "nav-link w-100 active"
                        : "nav-link w-100"
                    }
                    id="Farmer-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#Farmer"
                    type="button"
                    role="tab"
                  >
                    <span class="fw-medium fs-20 white-space-nowrap">
                      I am a Farmer
                    </span>
                  </button>
                </li>
                <li class="nav-item flex-1" role="presentation">
                  <button
                    class={
                      "nav-link w-100" +
                      (ActiveTab === "Parivartan" ? " active" : "")
                    }
                    id="Parivartan-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#Parivartan"
                    type="button"
                    role="tab"
                  >
                    <span class="fw-medium fs-20 white-space-nowrap">
                      I want Parivartan Trial
                    </span>
                  </button>
                </li>
                <li class="nav-item flex-1" role="presentation">
                  <button
                    class="nav-link w-100"
                    id="Collaborate-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#Collaborate"
                    type="button"
                    role="tab"
                  >
                    <span class="fw-medium fs-20 white-space-nowrap">
                      I want to Collaborate
                    </span>
                  </button>
                </li>
              </ul>

              <div class="tab-content enq-Formscommon" id="planTabsContent">
                <div
                  class={
                    "tab-pane fade  customertabs-penel pt-md-5" +
                    (ActiveTab == "customer" ? " show active" : "")
                  }
                  id="customer"
                  role="tabpanel"
                >
                  <div class="row">
                    <div class="col-md-6 mb-m-0 mb-4">
                      <div class="contactwr maxw-290">
                        <span class="fs-12">I am a Customer</span>
                        <h2>Reach Out!</h2>
                        <div class="desc d-flex align-items-center gap-3">
                          <div class="icon">
                            <img
                              class="img-fluid max-w-47"
                              src="assets/images/enquiry/customer.png"
                              alt="customer"
                            />
                          </div>
                          <p class="mb-0">
                            Ask us about our products, traceability, or
                            delivery.
                          </p>
                        </div>
                        <div class="cont-detile pt-4 mt-3 d-flex flex-column gap-3">
                          <div class="d-flex justify-content-start align-items-center gap-3 phone">
                            <i class="fa-solid fa-phone f-22"></i>
                            <span class="ms-2 colorContact">
                              +91 9599295211
                            </span>
                          </div>
                          <div class="d-flex justify-content-start align-items-center gap-3 email">
                            <i class="fa-solid fa-envelope f-22"></i>
                            <span class="ms-2 colorContact">
                              info@naturalornothing.co
                            </span>
                          </div>
                          <div class="d-flex justify-content-start align-items-center gap-3 location">
                            <i class="fa-solid fa-location-dot f-22"></i>

                            <span class="ms-2 colorContact">
                              Gurugram, Haryana
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="form-container">
                        <form onSubmit={handleSubmit}>
                          <div className="mb-3">
                            <input
                              type="text"
                              className="form-control colorContact"
                              name="fullName"
                              placeholder="Full Name"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              required
                            />
                          </div>

                          <div className="mb-md-0 mb-3">
                            <input
                              type="text"
                              className="form-control colorContact"
                              name="city"
                              placeholder="City"
                              value={city}
                              onChange={(e) => setCity(e.target.value)}
                              required
                            />
                          </div>

                          <div className="mb-3">
                            <input
                              type="email"
                              className="form-control colorContact"
                              name="email"
                              placeholder="Email ID"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                            />
                          </div>

                          <div className="mb-3">
                            <input
                              type="number"
                              className="form-control colorContact"
                              name="phone"
                              placeholder="Phone Number"
                              value={phone}
                              onChange={(e) => {
                                  const value = e.target.value;
                                  // Allow only numbers and max 10 digits
                                  if (value.length <= 10) {
                                    setPhone(value);
                                  }
                                }}

                              required
                            />
                          </div>

                          <div className="mb-4">
                            <input
                              type="text"
                              className="form-control colorContact"
                              name="message"
                              placeholder="How can we help you?"
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              required
                            />
                          </div>

                          <div className="d-flex justify-content-center gap-3 flex-md-row flex-column">
                            <button
                              type="submit"
                              className="btn btnprofile-comman btnprofile-bg rounded-0"
                            >
                              Let’s Talk!
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  class="tab-pane fade Farmertabs-penel pt-5"
                  id="Farmer"
                  role="tabpanel"
                >
                  <div class="row">
                    <div class="col-md-6 mb-m-0 mb-4">
                      <div class="contactwr maxw-290">
                        <span class="fs-12">I am a Farmer</span>
                        <h2>Reach Out!</h2>
                        <div class="desc d-flex align-items-center gap-3">
                          <div class="icon">
                            <img
                              class="img-fluid max-w-47"
                              src="assets/images/enquiry/farmer.png"
                              alt="farmer"
                            />
                          </div>
                          <p class="mb-0">
                            Want to join Project Parivartan? We’ll guide you.
                          </p>
                        </div>
                        <div class="cont-detile pt-4 mt-3 d-flex flex-column gap-3">
                          <div class="d-flex justify-content-start align-items-center gap-3 phone">
                            <i class="fa-solid fa-phone f-22"></i>
                            <span class="ms-2 colorContact">
                              +91 9599295211
                            </span>
                          </div>
                          <div class="d-flex justify-content-start align-items-center gap-3 email">
                            <i class="fa-solid fa-envelope f-22"></i>
                            <span class="ms-2 colorContact">
                              info@naturalornothing.co
                            </span>
                          </div>
                          <div class="d-flex justify-content-start align-items-center gap-3 location">
                            <i class="fa-solid fa-location-dot f-22"></i>

                            <span class="ms-2 colorContact">
                              Gurugram, Haryana
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="form-container">
                        <form onSubmit={handleFarmerSubmit}>
                          <div className="mb-3">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="Full Name"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              required
                            />
                          </div>

                          <div className="mb-3">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="Village / District"
                              value={villageDistrict}
                              onChange={(e) =>
                                setVillageDistrict(e.target.value)
                              }
                              required
                            />
                          </div>

                          <div className="mb-3">
                            <input
                              type="number"
                              className="form-control colorContact"
                              placeholder="Phone Number"
                              value={phone}
                              onChange={(e) => {
                                  const value = e.target.value;
                                  // Allow only numbers and max 10 digits
                                  if (value.length <= 10) {
                                    setPhone(value);
                                  }
                                }}
                              required
                            />
                          </div>

                          <div className="mb-3">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="Type of Crops You Grow"
                              value={crops}
                              onChange={(e) => setCrops(e.target.value)}
                              required
                            />
                          </div>

                          <div className="mb-3">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="Land Size (in acres)"
                              value={landSize}
                              onChange={(e) => setLandSize(e.target.value)}
                              required
                            />
                          </div>

                          <div className="mb-3">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="Are you currently using chemicals? (Yes/No)"
                              value={usingChemicals}
                              onChange={(e) =>
                                setUsingChemicals(e.target.value)
                              }
                              required
                            />
                          </div>

                          <div className="mb-4">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="What support are you looking for?"
                              value={supportNeeded}
                              onChange={(e) => setSupportNeeded(e.target.value)}
                              required
                            />
                          </div>

                          <div className="d-flex justify-content-center gap-3 flex-md-row flex-column">
                            <button
                              type="submit"
                              className="btn btnprofile-comman btnprofile-bg rounded-0"
                            >
                              Let’s Talk!
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  class={
                    "tab-pane fade pt-5" +
                    (ActiveTab == "Parivartan" ? " show active" : "")
                  }
                  id="Parivartan"
                  role="tabpanel"
                >
                  <div class="row">
                    <div class="col-md-6 mb-m-0 mb-4">
                      <div class="contactwr maxw-290">
                        <span class="fs-12">I want a Parivartan Trial</span>
                        <h2>Reach Out!</h2>
                        <div class="desc d-flex align-items-center gap-3">
                          <div class="icon">
                            <img
                              class="img-fluid max-w-47"
                              src="assets/images/enquiry/parivartan.png"
                              alt="parivartan"
                            />
                          </div>
                          <p class="mb-0">
                            Get a taste of our farm-fresh produce—on trial, on
                            us.
                          </p>
                        </div>
                        <div class="cont-detile pt-4 mt-3 d-flex flex-column gap-3">
                          <div class="d-flex justify-content-start align-items-center gap-3 phone">
                            <i class="fa-solid fa-phone f-22"></i>
                            <span class="ms-2 colorContact">
                              +91 9599295211
                            </span>
                          </div>
                          <div class="d-flex justify-content-start align-items-center gap-3 email">
                            <i class="fa-solid fa-envelope f-22"></i>
                            <span class="ms-2 colorContact">
                              info@naturalornothing.co
                            </span>
                          </div>
                          <div class="d-flex justify-content-start align-items-center gap-3 location">
                            <i class="fa-solid fa-location-dot f-22"></i>

                            <span class="ms-2 colorContact">
                              Gurugram, Haryana
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="form-container">
                        <form onSubmit={handleParivartanSubmit}>
                          <div className="mb-3">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="Full Name"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              required
                            />
                          </div>

                          <div className="mb-md-0 mb-3">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="Location"
                              value={location}
                              onChange={(e) => setLocation(e.target.value)}
                              required
                            />
                          </div>

                          {/* <div className="mb-3">
                            <select
                              className="form-select colorContact"
                              value={trialType}
                              onChange={(e) => setTrialType(e.target.value)}
                              required
                            >
                              <option value="">Trial Type</option>
                              <option value="Kitchen Garden">
                                Kitchen Garden
                              </option>
                              <option value="Farm Trial">Farm Trial</option>
                              <option value="Community Setup">
                                Community Setup
                              </option>
                            </select>
                          </div> */}

                          <div className="mb-3">
                            <input
                              type="number"
                              className="form-control colorContact"
                              placeholder="Phone Number"
                              value={phoneNumber}
                              onChange={(e) => {
                                const value = e.target.value;
                                // Allow only numbers and max 10 digits
                                if (value.length <= 10) {
                                  setPhoneNumber(value);
                                }
                              }}
                              required
                            />
                          </div>

                          <div className="mb-4">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="Briefly tell us why you’re interested"
                              value={interestReason}
                              onChange={(e) =>
                                setInterestReason(e.target.value)
                              }
                              required
                            />
                          </div>

                          <div className="d-flex justify-content-center gap-3 flex-md-row flex-column">
                            <button
                              type="submit"
                              className="btn btnprofile-comman btnprofile-bg rounded-0"
                            >
                              Reach Out!
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  class="tab-pane fade pt-5"
                  id="Collaborate"
                  role="tabpanel"
                >
                  <div class="row">
                    <div class="col-md-6 mb-m-0 mb-4">
                      <div class="contactwr maxw-290">
                        <span class="fs-12">I want to Collaborate</span>
                        <h2>Reach Out!</h2>
                        <div class="desc d-flex align-items-center gap-3">
                          <div class="icon">
                            <img
                              class="img-fluid max-w-47"
                              src="assets/images/enquiry/collobrate.png"
                              alt="parivartan"
                            />
                          </div>
                          <p class="mb-0">
                            Let’s build something meaningful together.
                          </p>
                        </div>
                        <div class="cont-detile pt-4 mt-3 d-flex flex-column gap-3">
                          <div class="d-flex justify-content-start align-items-center gap-3 phone">
                            <i class="fa-solid fa-phone f-22"></i>
                            <span class="ms-2 colorContact">
                              +91 9599295211
                            </span>
                          </div>
                          <div class="d-flex justify-content-start align-items-center gap-3 email">
                            <i class="fa-solid fa-envelope f-22"></i>
                            <span class="ms-2 colorContact">
                              info@naturalornothing.co
                            </span>
                          </div>
                          <div class="d-flex justify-content-start align-items-center gap-3 location">
                            <i class="fa-solid fa-location-dot f-22"></i>

                            <span class="ms-2 colorContact">
                              Gurugram, Haryana
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="form-container">
                        <form onSubmit={handleCollaborateSubmit}>
                          <div className="mb-3">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="Full Name"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              required
                            />
                          </div>

                          <div className="mb-md-0 mb-3">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="Organization / Brand Name"
                              value={organizationName}
                              onChange={(e) =>
                                setOrganizationName(e.target.value)
                              }
                              required
                            />
                          </div>

                          <div className="mb-md-0 mb-3">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="Designation"
                              value={designation}
                              onChange={(e) => setDesignation(e.target.value)}
                              required
                            />
                          </div>

                          <div className="mb-md-0 mb-3">
                            <input
                              type="email"
                              className="form-control colorContact"
                              placeholder="Email ID"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                            />
                          </div>

                          <div className="mb-3">
                            <input
                              type="number"
                              className="form-control colorContact"
                              placeholder="Phone Number"
                              value={phoneNumber}
                              onChange={(e) => {
                                  const value = e.target.value;
                                  // Allow only numbers and max 10 digits
                                  if (value.length <= 10) {
                                    setPhoneNumber(value);
                                  }
                                }}
                              required
                            />
                          </div>

                          <div className="mb-4">
                            <input
                              type="text"
                              className="form-control colorContact"
                              placeholder="What kind of collaboration are you interested in?"
                              value={collaborationInterest}
                              onChange={(e) =>
                                setCollaborationInterest(e.target.value)
                              }
                              required
                            />
                          </div>

                          <div className="d-flex justify-content-center gap-3 flex-md-row flex-column">
                            <button
                              type="submit"
                              className="btn btnprofile-comman btnprofile-bg rounded-0"
                            >
                              Reach Out!
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Counter pageType="home" />
        <HumbugerMenu />
      </main>
      <Footer />
    </>
  );
}
