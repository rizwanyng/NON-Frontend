"use client";
import Link from "next/link";
import React, { useState } from "react";
import { CommonAPi } from "../API/CommonApi";
import { Endpoints } from "../API/Endpoints";
import ToastMessage from "../Utils/ToastMessage";
import { useRouter } from "next/navigation";

export default function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let data = {
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: password,
    };

    try {
      let resp = await CommonAPi(Endpoints.register, data);

      if (resp && resp.status == true) {
        ToastMessage.Success(resp.message);
        if (typeof window !== "undefined" && window.localStorage) {
            localStorage.setItem("userEmail", email);
        }
        router.push("/user-verify");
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

                <div className="form-outline mb-4 position-relative username-field">
                  <img
                    src="assets/images/login/user.png"
                    className="position-absolute"
                    alt="Full Name"
                  />
                  <input
                    type="text"
                    id="name"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                    }}
                    required
                    className="form-control form-control-lg primary-color placeholder-size input-border-color"
                    placeholder="First Name"
                  />
                </div>

                <div className="form-outline mb-4 position-relative username-field">
                  <img
                    src="assets/images/login/user.png"
                    className="position-absolute"
                    alt="Last Name"
                  />
                  <input
                    type="text"
                    id="lastName"
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                    }}
                    required
                    className="form-control form-control-lg primary-color placeholder-size input-border-color"
                    placeholder="Last Name"
                  />
                </div>

                <div className="form-outline mb-4 position-relative">
                  <img
                    src="assets/images/login/email.png"
                    className="position-absolute"
                    alt="email"
                  />
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                    }}
                    required
                    className="form-control form-control-lg primary-color placeholder-size input-border-color"
                    placeholder="Email"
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
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                    }}
                    required
                    className="form-control form-control-lg primary-color placeholder-size input-border-color"
                    placeholder="Password"
                  />
                </div>

                <div className="d-flex justify-content-between align-items-center pt-3">
                  <div className="form-check d-flex justify-content-start">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value=""
                      id="form1Example3"
                      required
                    />
                    <label
                      className="form-check-label primary-color ms-2"
                      for="form1Example3"
                    >
                      {" "}
                      I agree to the{" "}
                      <Link className="primary-color" href="/terms-conditions">
                        Terms and Conditions
                      </Link>{" "}
                    </label>
                  </div>
                </div>
                <div className="pt-1 mb-4">
                  <button
                    data-mdb-button-init
                    data-mdb-ripple-init
                    className="btn btnFull"
                    type="submit"
                  >
                    Sign Up
                  </button>
                </div>

                {/* <div className="social-line text-center">
                  <span className="light-blue">or continue with</span>
                </div>
                <div className="social-login d-flex justify-content-center text-center mt-4 pt-1 mb-3">
                  <a href="#!" className="">
                    <img
                      className="img-fluid"
                      src="assets/images/login/google.png"
                      alt="google"
                    />
                  </a>
                  <a href="#!" className="">
                    <img
                      className="img-fluid"
                      src="assets/images/login/fb.png"
                      alt="fb"
                    />
                  </a>
                  <a href="#!" className="">
                    <img
                      className="img-fluid"
                      src="assets/images/login/apple.png"
                      alt="apple"
                    />
                  </a>
                </div> */}
                <p className="text-center fs-14 light-blue">
                  Already have an account?{" "}
                  <Link href="/login" className="text-underline primary-color">
                    Sign In
                  </Link>
                </p>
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
