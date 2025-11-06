"use client";
import React, { useEffect, useState } from "react";
import { CommonAPi } from "../../API/CommonApi";
import { FatechApi } from "../../API/FatechApi";
import { Endpoints } from "../../API/Endpoints";
import ToastMessage from "../../Utils/ToastMessage";

export default function Page({type}) {
  const [data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [type]);

  const fetchData = async () => {
    try {
      const response = await FatechApi(`${Endpoints.GetPage}/${type}`);
      if (response && response.status === true) {
       
        setData(response.data);
      } else {
        ToastMessage.Error(response.message);
      }
    } catch (error) {
      console.error("Error fetching :", error);
    }
  };


    return (
        <>
            <section className="checkoutmain">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 mt-5 text-dark">
                            {data ? (
                                <div dangerouslySetInnerHTML={{ __html: data.content }} />
                            ) : (
                                <p>Loading page content...</p>
                            )}
                        </div>
                    </div>
                </div>
            </section>   
        </>
    )
}
