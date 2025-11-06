"use client";
import React, { useEffect, useState } from "react";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";

export default function WhyChoose({pageType, cmsData}) {
    const [data, setData] = useState([]);

    useEffect(() => {
        handleGetData();
    }, []);

    const handleGetData = async () => {
        try {
        let resp = await FatechApi(Endpoints.WhyChoose + `/${pageType}`);
            if (resp && resp.status === true) {
                setData(resp.data);
            }
        } catch (e) {
            if (e && e.response && e.response.data && e.response.data.message) {
                ToastMessage.Error(e.response.data.message);
            }
        }
    };
    return (
        <section className="why-chooseSection py-50">
            <div className="container">
                <div className="row">
                <div className="col-lg-6 mb-4 mb-lg-0">
                    <img
                    src={cmsData?.whyChooseImage}
                    className="img-fluid"
                    alt="why-choose"
                    />
                </div>
                <div className="col-lg-6">
                    <div className="content-wr">
                    <h2>{cmsData?.whyChooseTitle ? cmsData?.whyChooseTitle : ""}</h2>

                    {data?.map((item, index) => (
                        <div key={index}>
                        <div className="points py-3 d-flex align-items-center">
                            <div className="numberwr me-4 ">
                            <div className="number d-flex justify-content-center align-items-center">
                                {index + 1}
                            </div>
                            </div>
                            <div className="content">
                            <h5 className="mb-1 fw-normal">{item.title}</h5>
                            <p className="fs-18 m-0">{item.description}</p>
                            </div>
                        </div>
                        <div className="whychooseborder"></div>
                        </div>
                    ))}
                    </div>
                </div>
                </div>
            </div>
        </section>
    )
}
