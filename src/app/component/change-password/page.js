"use client";
import React, {  useState } from "react";
import { CommonAPi } from "../../API/CommonApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";
import { useRouter } from "next/navigation";

export default function ChangePassword() {
  const [CurrentPassword, setCurrentPassword] = useState("");
  const [NewPassword, setNewPassword] = useState("");
  const [ConfirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();

   const handleSubmit = async (e) => {
    e.preventDefault();
  
    let data = {
      currentPassword: CurrentPassword,
      newPassword: NewPassword,
      confirmPassword: ConfirmPassword,
    };

    try {
      let resp = await CommonAPi(Endpoints.ChangePassword, data);

      if (resp && resp.status == true) {
        setCurrentPassword("");
        setConfirmPassword("");
        setNewPassword("");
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
        class="tab-pane fade profiletabs-penel profiletabs-bg-colored"
        id="changepass"
        role="tabpanel"
      >
        <div class="password-form">
          <form onSubmit={handleSubmit} method="post">
            <div class="mb-3">
              <label
                for="currentPassword"
                class="form-label profilebtns text-uppercase fw-semibold"
              >
                Enter Current Password
              </label>
              <input
                type="password"
                class="form-control bgwhite"
                id="currentPassword"
                value={CurrentPassword}
                onChange={(e)=>{
                    setCurrentPassword(e.target.value)
                }}
                placeholder="Enter Current Password"
              />
            </div>
            <div class="mb-3">
              <label
                for="newPassword"
                class="form-label profilebtns text-uppercase fw-semibold"
              >
                Enter New Password
              </label>
              <input
                type="password"
                class="form-control bgwhite"
                id="newPassword"
                value={NewPassword}
                onChange={(e)=>{
                    setNewPassword(e.target.value)
                }}
                placeholder="Enter New Password"
              />
            </div>
            <div class="mb-4">
              <label
                for="confirmPassword"
                class="form-label profilebtns text-uppercase fw-semibold"
              >
                Confirm New Password
              </label>
              <input
                type="password"
                class="form-control bgwhite"
                id="confirmPassword"
                value={ConfirmPassword}
                onChange={(e)=>{
                    setConfirmPassword(e.target.value)
                }}
                placeholder="Confirm New Password"
              />
            </div>
            <div class="text-center">
                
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
