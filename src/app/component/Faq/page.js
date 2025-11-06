"use client";
import React, { useEffect, useState } from "react";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";
import Link from "next/link";
import striptags from "striptags";
export default function Faq({ pageType }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = async () => {
    try {
      let resp = await FatechApi(Endpoints.GetFaq + `/${pageType}`);
      if (resp && resp.status === true) {
        setData(resp.data);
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
    <>
      <section className="faqSection py-5">
        <div className="container container-custom">
          <div className="row">
            <div className="col-12">
              <h2 className="text-center">FAQs</h2>
            </div>
            <div className="col-12">
              <div className="accordion" id="accordionExample">
                {data && data.length > 0 ? (
                  data.map((faq, idx) => (
                    <div className="accordion-item" key={faq.id || idx}>
                      <h2 className="accordion-header">
                        <button
                          className={`accordion-button justify-content-between${
                            idx === 0 ? "" : " collapsed"
                          }`}
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#collapse${idx}`}
                          aria-expanded={idx === 0 ? "true" : "false"}
                          aria-controls={`collapse${idx}`}
                        >
                          <span className="fs-18 color-dark-blue Lexend-font fw-normal" dangerouslySetInnerHTML={{ __html: faq.question }}>
                          
                          </span>
                          <i className="ms-2 fa-solid fa-arrow-right-long color-active"></i>
                        </button>
                      </h2>
                      <div
                        id={`collapse${idx}`}
                        className={`accordion-collapse collapse${
                          idx === 0 ? " show" : ""
                        }`}
                        data-bs-parent="#accordionExample"
                      >
                        <div className="accordion-body" dangerouslySetInnerHTML={{ __html: faq.answer }}>
                       
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4">No FAQs available.</div>
                )}
              </div>
            </div>
            <div className="col-12 text-center">
              <Link
                className="subscribe-btn mt-4 mx-auto"
                href="/enquire-customer"
              >
                I have another query
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
