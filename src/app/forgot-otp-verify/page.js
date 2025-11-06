"use client";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { CommonAPi } from "../API/CommonApi";
import { Endpoints } from "../API/Endpoints";
import ToastMessage from "../Utils/ToastMessage";
import { useRouter } from "next/navigation";

export default function ForgotOtpVerify() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [timer, setTimer] = useState(90);
  const [canResend, setCanResend] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const inputsRef = useRef([]);
  const router = useRouter();
  const timerRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      setEmail(localStorage.getItem("userEmail"));
    }
    
    // Start the initial timer
    startTimer();
    
    // Cleanup timer on unmount
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const startTimer = () => {
    setTimer(90);
    setCanResend(false);
    
    timerRef.current = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer <= 1) {
          setCanResend(true);
          clearInterval(timerRef.current);
          return 0;
        }
        return prevTimer - 1;
      });
    }, 1000);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleResendOtp = async () => {
    if (!canResend || isResending) return;
    
    setIsResending(true);
    
    try {
      // Using SendEmail endpoint for forgot password resend (adjust if you have a different endpoint)
      const resp = await CommonAPi(Endpoints.SendEmail, { email });
      if (resp?.status === true) {
        ToastMessage.Success(resp.message || "OTP sent successfully to your email");
        // Clear the current OTP inputs
        setOtp(new Array(6).fill(""));
        // Focus on the first input
        if (inputsRef.current[0]) {
          inputsRef.current[0].focus();
        }
        // Restart the timer
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
        startTimer();
      } else {
        ToastMessage.Error(resp.message || "Failed to resend OTP");
      }
    } catch (error) {
      ToastMessage.Error("Failed to resend OTP. Please try again.");
    } finally {
      setIsResending(false);
    }
  };

  const handleOtpChange = (el, idx) => {
    const val = el.value.replace(/\D/, "");

    const newOtp = [...otp];
    newOtp[idx] = val;

    setOtp(newOtp);

    if (val && idx < 5) {
      inputsRef.current[idx + 1].focus();
    } else if (!val && idx > 0) {
      // Move focus to previous field if input cleared
      inputsRef.current[idx - 1].focus();
    }
  };

  const handleBackspace = (e, idx) => {
    if (e.key === "Backspace" && idx > 0 && !otp[idx]) {
      inputsRef.current[idx - 1].focus();
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    const fullOtp = otp.join("");
    if (fullOtp.length !== 6) {
      ToastMessage.Error("Please enter full OTP");
      return;
    }

    try {
      const resp = await CommonAPi(Endpoints.ForgotOtpVerify, { email, otp: fullOtp });
      if (resp?.status == true) {
        ToastMessage.Success(resp.message);
       
        if (typeof window !== "undefined" && window.localStorage) {
          localStorage.setItem("forgotPasswordOtp", fullOtp);
        }

        // Clear the timer
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }

        router.push("/reset-password");
      } else {
        ToastMessage.Error(resp.message);
      }
    } catch (e) {
      ToastMessage.Error("OTP verification failed");
    }
  };

  return (
    <section className="vh-100 login-page">
      <div className="container-fluid h-100">
        <div className="row h-100">
          <div className="col-md-6 text-black">
            <div className="px-lg-5 ms-xl-4 mt-4 top-logo-part">
              <span className="h1 fw-bold mb-0">
                <Link href="/" className="text-decoration-none primary-color">
                  <img 
                    src="assets/images/NON-Logo-colored.png" 
                    alt="" 
                    style={{
                      maxWidth: '110px'
                    }}
                  />
                </Link>
              </span>
            </div>

            <div className="d-lg-flex align-items-center justify-content-center h-custom-2 px-lg-5 ms-xl-4 pt-lg-5 mt-xl-n5 h-lg-100 pt-4">
              <form onSubmit={handleOtpSubmit}>
                <h3 className="fw-normal fs-30 mb-0">Welcome to</h3>
                <h2 className="title-brown fw-bold mb-0">
                  Natural Or Nothing
                </h2>

                <div className="mt-3 mb-3 text-center">
                  <p className="mb-0">Enter the 6-digit OTP sent to</p>
                  <p className="fw-bold title-brown">{email}</p>
                </div>

                <div className="d-flex gap-2 justify-content-center mt-3">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      type="text"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleOtpChange(e.target, idx)}
                      onKeyDown={(e) => handleBackspace(e, idx)}
                      ref={(el) => (inputsRef.current[idx] = el)}
                      className="form-control text-center input-border-color"
                      style={{
                        width: "40px",
                        height: "50px",
                        fontSize: "20px",
                        borderRadius: "6px",
                      }}
                    />
                  ))}
                </div>

                <div className="text-center mt-3 mb-3">
                  {!canResend ? (
                    <p className="mb-0 text-muted">
                      Resend OTP in {formatTime(timer)}
                    </p>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-link p-0 text-decoration-none title-brown"
                      onClick={handleResendOtp}
                      disabled={isResending}
                      style={{
                        // color: '#007bff',
                        fontSize: '14px',
                        fontWeight: '500'
                      }}
                    >
                      {isResending ? 'Sending...' : 'Resend OTP'}
                    </button>
                  )}
                </div>

                <div className="pt-1 mb-4">
                  <button
                    className="btn btnFull"
                    type="submit"
                  >
                    Verify OTP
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
          </div>
        </div>
      </div>
    </section>
  );
}