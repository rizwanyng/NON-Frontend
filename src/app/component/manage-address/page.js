"use client";
import React, { useEffect, useState } from "react";
import { CommonAPi } from "../../API/CommonApi";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";
import Swal from "sweetalert2";

export default function ManageAddress() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("India");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [apartment, setApartment] = useState("");
  const [modelShow, setModelShow] = useState(false);
  const [type, setType] = useState("Home");
  const [is_default, setIs_default] = useState(false);

  const [addressData, setAddressData] = useState([]);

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
  const handleSubmit = async () => {
    const addressData = {
      firstName: firstName,
      lastName: lastName,
      email: email,
      country: country,
      state: state,
      city: city,
      address: address,
      pincode: pinCode,
      phone: phone,
      apartment: apartment,
      type: type,
      is_default: is_default,
    };

    try {
      let resp = await CommonAPi(Endpoints.GetAddress, addressData);
      if (resp && resp.status === true) {
        fetchAddress();
        ToastMessage.Success("Address saved successfully.");
        setModelShow(false);
        setFirstName("");
        setLastName("");
        setEmail("");
        setPhone("");
        setCountry("");
        setState("");
        setCity("");
        setAddress("");
        setPinCode("");
        setApartment("");
        setType("");
        setIs_default("");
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
        } 
      } 
    } finally {
      setIsPaying(false);
    }
  };

  useEffect(() => {
    fetchAddress();
  }, []);

  const fetchAddress = async () => {
    try {
      const response = await FatechApi(Endpoints.GetAddress);
      if (response && response.status === true) {
        // Handle the response data as needed
        setAddressData(response.data);
      } else {
        ToastMessage.Error(response.message);
      }
    } catch (error) {
      console.error("Error fetching address:", error);

      if (error.response && error.response.status === 401) {
        // Session expired — clean up and redirect
        localStorage.removeItem("token");
        localStorage.removeItem("user"); // if you store user data too
        ToastMessage.Error("Session expired. Please login again.");

        // Redirect to login page
        window.location.href = "/login";
      } 
    }
  };

  const handleDeleteAddress = async (Id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to delete this address?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return; // Cancelled by user

    try {
      const response = await FatechApi(Endpoints.GetAddress + "/" + Id);

      if (response && response.status === true) {
        fetchAddress(); // Refresh the address list
        ToastMessage.Success("Address deleted successfully.");
      } else {
        ToastMessage.Error(response.message || "Failed to delete address.");
      }
    } catch (error) {
      console.error("Error deleting address:", error);

      if (error.response && error.response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        ToastMessage.Error("Session expired. Please login again.");
        window.location.href = "/login";
      } 
    }
  };

  const handleSetDefaultAddress = async (Id) => {
    try {
      const response = await FatechApi(Endpoints.DefaultAddress + "/" + Id);
      if (response && response.status === true) {
        // Handle the response data as needed
        ToastMessage.Success("Default Address saved successfully.");
        fetchAddress();
      } else {
        ToastMessage.Error(response.message);
      }
    } catch (error) {
      console.error("Error fetching address:", error);

      if (error.response && error.response.status === 401) {
        // Session expired — clean up and redirect
        localStorage.removeItem("token");
        localStorage.removeItem("user"); // if you store user data too
        ToastMessage.Error("Session expired. Please login again.");

        // Redirect to login page
        window.location.href = "/login";
      } 
    }
  };

  return (
    <>
      <div
        class="tab-pane profiletabs-penel "
        id="manageAddress"
        role="tabpanel"
      >
        <div class="container py-4">
          <div class="d-flex justify-content-between align-items-center mb-4 flex-md-nowrap flex-wrap gap-2">
            <h4>Manage Addresses</h4>
            <button
              class="btn btnprofile-comman btnprofile-bg"
              onClick={() => {
                setModelShow(true);
              }}
            >
              Add a New Address
            </button>
          </div>
          {addressData.map((item, index) => {
            return (
              <div class="mb-3 address-card" key={index}>
                <span class="label-badge">{item?.type}</span>
                <div class="ellipsis-btn">
                  <button
                    className="btn"
                    onClick={() => {
                      handleDeleteAddress(item?.id);
                    }}
                  >
                    Delete
                  </button>
                </div>

                <div>
                  <strong>
                    {item?.firstName} {item?.lastName}
                  </strong>{" "}
                  <span class="text-muted">{item?.phone}</span>
                </div>
                <div class="text-muted">
                  {item?.apartment}, {item?.address}, {item?.city},{" "}
                  {item?.state}, {item?.country} -{" "}
                  <strong>{item?.pincode}</strong>
                </div>
                <div class="text-muted">
                  <div class="d-flex gap-2">
                    <input
                      type="checkbox"
                      name="is_default"
                      checked={item?.is_default == "1" ? true : false}
                      onChange={() => {
                        handleSetDefaultAddress(item.id);
                      }}
                    />
                    <label class="form-check-label" htmlFor="default">
                      Is Default
                    </label>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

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
                Create New Address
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
            <div class="modal-body">
              <div className=" maxw-870 mx-auto">
                <div className="delivery mt-4">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSubmit();
                    }}
                  >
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
                      <div className="mb-3 col-6">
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
                      <div className="mb-3 col-6">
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
                      <div className="mb-3 col-12">
                        <div className="countryBox mb-3 position-relative">
                          <select
                            className="form-select custom-select-box"
                            id="countrySelect"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            required
                          >
                            <option value={""}>Select Country</option>
                            <option value={"India"}>India</option>
                          </select>
                        </div>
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
                      <div className="col-lg-4 col-md-6">
                        <div class="mb-3">
                          <label class="address-type-label">Address Type</label>
                          <div class="d-flex justify-content-between">
                            <div class="form-check form-check-inline">
                              <input
                                class="form-check-input"
                                type="radio"
                                name="addressType"
                                id="home"
                                value={"Home"}
                                checked={type === "Home"}
                                onChange={() => setType("Home")}
                              />
                              <label class="form-check-label" htmlFor="home">
                                Home
                              </label>
                            </div>
                            <div class="form-check form-check-inline">
                              <input
                                class="form-check-input"
                                type="radio"
                                name="addressType"
                                id="work"
                                value="Work"
                                checked={type === "Work"}
                                onChange={() => setType("Work")}
                              />
                              <label class="form-check-label" htmlFor="work">
                                Work
                              </label>
                            </div>
                            <div class="form-check form-check-inline">
                              <input
                                class="form-check-input"
                                type="radio"
                                name="addressType"
                                id="Other"
                                value="Other"
                                checked={type === "Other"}
                                onChange={() => setType("Other")}
                              />
                              <label class="form-check-label" htmlFor="Other">
                              Other
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-12 col-md-12">
                        <div class="mb-3 ">
                          <div class="form-check form-check-inline">
                            <input
                              class="form-check-input"
                              type="checkbox"
                              name="is_default"
                              id="default"
                              value="1"
                              checked={is_default}
                              onChange={(e) => setIs_default(e.target.checked)}
                            />
                            <label class="form-check-label" htmlFor="default">
                              Is Default
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-12 col-md-12 text-center">
                        <button
                          class="btn btnprofile-comman btnprofile-bg"
                          type="submit"
                        >
                          Submit
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
