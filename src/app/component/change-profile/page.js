"use client";
import React, { useEffect, useState } from "react";
import { CommonAPi } from "../../API/CommonApi";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";


export default function ChangePassword() {
  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Email, setEmail] = useState("");
  const [Phone, setPhone] = useState("");
  const [Id, setId] = useState("");
  const [editStatus, setEditStatus] = useState(false);

  useEffect(() => {
    handleGetProfile();
  }, [])
  
   const handleGetProfile = async () => {
    try {
      let resp = await FatechApi(Endpoints.Profile);
      if (resp && resp.status == true) {
        setId(resp?.data?.id);
        setFirstName(resp?.data?.firstName);
        setLastName(resp?.data?.lastName);
        setEmail(resp?.data?.email);
        setPhone(resp?.data?.phone);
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
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    let data = {
      id: Id,
      firstName: FirstName,
      lastName: LastName,
      phone: Phone,
      
    };
    try {
      let resp = await CommonAPi(Endpoints.ProfileUpdate, data);

      if (resp && resp.status == true) {
        setEditStatus(false);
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
    } 
  } 
}
  };

  return (
    <>
      <div
        class="tab-pane fade show active profiletabs-penel profiletabs-bg-colored"
        id="profile"
        role="tabpanel"
      >
        <div class="form-container">
          <form onSubmit={handleSubmit} method="post">
            <div class="row mb-md-3">
              <div class="col-md-6 mb-md-0 mb-3">
                <label class="mb-md-1 profilebtns text-uppercase fw-semibold">
                  First Name
                </label>
                <input
                  type="text"
                  class={editStatus ? `form-control bgwhite` : "form-control"}
                  readOnly={!editStatus}
                  value={FirstName}
                  required
                  onChange={(e)=>{
                    setFirstName(e.target.value)
                  }}
                  placeholder="Please enter your first name"
                />
              </div>
              <div class="col-md-6 mb-md-0 mb-3">
                <label class="mb-md-1 profilebtns text-uppercase fw-semibold">
                  Last Name
                </label>
                <input
                  type="text"
                  class={editStatus ? `form-control bgwhite` : "form-control"}
                  readOnly={!editStatus}
                  value={LastName}
                  required
                  onChange={(e)=>{
                    setLastName(e.target.value)
                  }}
                  placeholder="Please enter your last name"
                />
              </div>
            </div>

            <div class="row mb-md-3">
              <div class="col-md-6 mb-md-0 mb-3">
                <label class="mb-md-1 profilebtns text-uppercase fw-semibold">
                  Email
                </label>
                <input
                  type="email"
                  class={editStatus ? `form-control bgwhite` : "form-control"}
                  readOnly
                  value={Email}
                
                  placeholder="Please enter your email"
                />
              </div>
              <div class="col-md-6 mb-md-0 mb-3">
                <label class="mb-md-1 profilebtns text-uppercase fw-semibold">
                  Phone Number
                </label>
                <input
                  type="text"
                  class={editStatus ? `form-control bgwhite` : "form-control"}
                  readOnly={!editStatus}
                   value={Phone}
                  onChange={(e)=>{
                    const value = e.target.value;
                    if(value.length <= 10){
                       setPhone(value)
                    }
                  }}
                  placeholder="Please enter your phone number"
                />
              </div>
            </div>

           
        

            <div class="d-flex justify-content-center gap-3 flex-md-row flex-column">
              <button
                type="button"
                class="btn btnprofile-comman btnprofile-outline"
                onClick={() => {
                  setEditStatus(true);
                }}
              >
                Edit Profile
              </button>
              <button type="submit" class="btn btnprofile-comman btnprofile-bg">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
