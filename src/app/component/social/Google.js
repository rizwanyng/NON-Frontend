"use client";
import React, { useEffect, useState } from "react";
import { CommonAPi } from "../../API/CommonApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";
import { useRouter } from "next/navigation";
import Link from "next/link";
export default function Google() {

  const router = useRouter();

  useEffect(() => {
    console.log(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID);
    // Load Google Sign-In script
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      window.google.accounts.id.initialize({
        client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID, // Add your Google Client ID in .env.local
        callback: handleGoogleSignIn,
        auto_select: false,
        context: "signin",
        ux_mode: "popup",
      });

      window.google.accounts.id.renderButton(
        document.getElementById("googleSignInButton"),
        {
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          width: 300,
        }
      );
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // Handle Google Sign-In callback
  const handleGoogleSignIn = async (response) => {
    try {
      // Decode the Google ID token to extract user info
      const idToken = response.credential;
      const userData = JSON.parse(atob(idToken.split(".")[1])); // Decode JWT payload

      const payload = {
        email: userData.email,
        firstName: userData.given_name,
        lastName: userData.family_name,
        googleId: userData.sub, // Google ID is in 'sub' field
      };
      console.log("userData____", userData);
      let resp = await CommonAPi(Endpoints.GoogleLogin, payload);

      if (resp && resp.status == true) {
       
          ToastMessage.Success(resp.message);
          localStorage.setItem("token", resp?.token);
          localStorage.setItem("user", JSON.stringify(resp?.user));
         
            router.push("/");
         
      } else {
        ToastMessage.Error(resp.message);
      }
    } catch (err) {
      console.log(
        err.message || "Failed to sign in with Google. Please try again."
      );
    }
  };

  return (
    <>
      <Link href={"#"} id="googleSignInButton" className="">
        <img
          className="img-fluid"
          src="assets/images/login/google.png"
          alt="google"
        />
      </Link>
    </>
  );
}
