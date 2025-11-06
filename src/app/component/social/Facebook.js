"use client";
import React, { useEffect, useState } from "react";
import { CommonAPi } from "../../API/CommonApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";
import { useRouter } from "next/navigation";
import Link from "next/link";
export default function Facebook() {

  const router = useRouter();

  useEffect(() => {
    // Load Facebook SDK
    window.fbAsyncInit = function () {
      FB.init({
        appId: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID, // Your Facebook App ID
        cookie: true,
        xfbml: true,
        version: "v18.0",
      });
    };

    (function (d, s, id) {
      const fjs = d.getElementsByTagName(s)[0];
      if (d.getElementById(id)) return;
      const js = d.createElement(s);
      js.id = id;
      js.src = "https://connect.facebook.net/en_US/sdk.js";
      fjs.parentNode.insertBefore(js, fjs);
    })(document, "script", "facebook-jssdk");
  }, []);

  // Handle Google Sign-In callback
 const handleFacebookLogin = () => {
  FB.login(function (response) {
    if (response.authResponse) {
      const { accessToken, userID } = response.authResponse;

      FB.api("/me", { fields: "name,email,first_name,last_name" }, async function (userData) {
        try {
          const payload = {
            email: userData.email,
            firstName: userData.first_name,
            lastName: userData.last_name,
            facebookId: userID,
          };

          const resp = await CommonAPi(Endpoints.FacebookLogin, payload);

          if (resp?.status) {
            ToastMessage.Success(resp.message);
            localStorage.setItem("token", resp.token);
            localStorage.setItem("user", JSON.stringify(resp.user));
            router.push("/");
          } else {
            ToastMessage.Error(resp.message);
          }
        } catch (err) {
          console.error("Error during Facebook login:", err.message);
        }
      });
    } else {
      ToastMessage.Error("Facebook login failed or cancelled.");
    }
  }, { scope: "email,public_profile" });
};

  return (
    <>
      <button type="button" onClick={handleFacebookLogin}  className="fecebook-login">
        <img
          className="img-fluid"
          src="assets/images/login/fb.png"
          alt="google"
        />
      </button >
    </>
  );
}
