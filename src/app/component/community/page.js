"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import ToastMessage from "../../Utils/ToastMessage";
import { useRouter } from "next/navigation";

export default function Community() {
  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  let token = null;
  if (typeof window !== "undefined") {
    token = localStorage.getItem("token");
  }
  useEffect(() => {
    setMounted(true);
    if (token) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, [token]);
  if (!mounted) {
    return null; // Prevents rendering on the server side
  }
  // Function to handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    ToastMessage.Success("You have been logged out successfully.");
    router.push("/");
  };
  return (
    <section className="ctaHomeSection py-50">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <h2>Join the Community</h2>
            <p className="fs-24 Lh-29 fw-normal maxw-710 mx-auto">
             Enjoy fresh, chemical-free produce and take a step toward a healthier lifestyle.
             
            </p>
           
            {isLoggedIn ? (
              <div className="btnwr d-flex gap-3 justify-content-center">
                <Link href="https://www.instagram.com/itsnaturalornothing" className="btnwhite btnSmall Lexend-font btnbrown-bg p-1" target="_blank">
                    <i className="footerlinks fa-brands fa-instagram"></i>
                </Link>

                {/* <Link
                  href="/profile"
                  className="btn btnwhite btnSmall Lexend-font btnbrown-bg"
                >
                  My Account
                </Link>
                <button
                  className="btn btnwhite btnSmall Lexend-font btnbrown-outline"
                  onClick={handleLogout}
                >
                  Log Out
                </button> */}
              </div>
            ) : (
              <div className="btnwr d-flex gap-3 justify-content-center">
                <Link href="https://www.instagram.com/itsnaturalornothing" className="btnwhite btnSmall Lexend-font btnbrown-bg p-1" target="_blank">
                    <i className="footerlinks fa-brands fa-instagram"></i>
                </Link>
                {/* <Link
                  href="/signup"
                  className="btn btnwhite btnSmall Lexend-font btnbrown-bg"
                >
                  Sign Up
                </Link>
                <Link
                  href="/login"
                  className="btn btnwhite btnSmall Lexend-font btnbrown-outline"
                >
                  Log In
                </Link> */}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
