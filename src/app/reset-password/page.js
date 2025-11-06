"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { CommonAPi } from "../API/CommonApi";
import { Endpoints } from "../API/Endpoints";
import ToastMessage from "../Utils/ToastMessage";
import { useRouter } from "next/navigation";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();

  
    useEffect(() => {
      if (typeof window !== "undefined" && window.localStorage) {
        setEmail(localStorage.getItem("userEmail"));
        setOtp(localStorage.getItem("forgotPasswordOtp"));
      }
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault();
        let data = {
            email:email,
            otp:otp,
            password: password,
            confirmPassword: confirmPassword,
        };

        try {
        let resp = await CommonAPi(Endpoints.ResetPassword, data);

        if (resp && resp.status == true) {
            ToastMessage.Success(resp.message);
            if (typeof window !== "undefined" && window.localStorage) {
                localStorage.removeItem("userEmail");
                localStorage.removeItem("userEmail");
            }
            router.push("/login");
        } else {
            ToastMessage.Error(resp.message);
        }
        } catch (e) {
    if (e.response) {
        const { status, data } = e.response;

        if (data && data.message) {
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
    <section className="vh-100 login-page">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-6 text-black">
            <div className="px-lg-5 ms-xl-4 mt-4 top-logo-part">
              <span className="h1 fw-bold mb-0">
                <Link href="/" className="text-decoration-none primary-color">
                   <img src="assets/images/NON-Logo-colored.png" alt="" style={{
                    maxWidth:'110px'
                  }}/>
                </Link>
              </span>
            </div>

            <div className="d-lg-flex align-items-center justify-content-center h-custom-2 px-lg-5 ms-xl-4 pt-lg-5 mt-xl-n5 h-lg-100 pt-4">
              <form onSubmit={handleSubmit} method="POST">
                <h3 className="fw-normal fs-30 mb-0 mt-3 mt-lg-0">Welcome to</h3>
                <h2 className="title-brown fw-bold pb-lg-5 pb-2 mb-0">
                  Natural Or Nothing
                </h2>

                <div className="form-outline position-relative mb-4">
                  <img
                    src="assets/images/login/password.png"
                    className="position-absolute"
                    alt="password"
                  />
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                    }}
                    required
                    className="form-control form-control-lg primary-color placeholder-size input-border-color"
                    placeholder="Password"
                  />
                </div>

                <div className="form-outline position-relative">
                  <img
                    src="assets/images/login/password.png"
                    className="position-absolute"
                    alt="password"
                  />
                  <input
                    type="password"
                    id="password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                    }}
                    required
                    className="form-control form-control-lg primary-color placeholder-size input-border-color"
                    placeholder="Confirm Password"
                  />
                </div>

                <div className="pt-1 mb-4">
                  <button
                    data-mdb-button-init
                    data-mdb-ripple-init
                    className="btn btnFull"
                    type="submit"
                  >
                    Reset Password
                  </button>
                </div>

               
              
              </form>
            </div>
          </div>
          <div className="col-md-6 px-0 d-none d-md-block">
            <div style={{
              backgroundImage: 'url("assets/images/login.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'left',
              height: '100%',
              width: '100%',
            }}>

            </div>
            {/* <img
              src="assets/images/login.png"
              alt="login"
              className="w-100 vh-100"
              style={{ objectFit: "cover", objectPosition: "left" }}
            /> */}
          </div>
        </div>
      </div>
    </section>
  );
}
