import React from "react";

export default function Information({data}) {
  return (
     <>
      {data && data.length > 0 && (
        <section className="companyoverview stepsection my-5">
          <div className="container">
            <div className="row text-center stats-box">
              {data.map((step, index) => (
                <div
                  key={index}
                  className={`col-lg-4 col-md-6 mb-lg-0 mb-3 stat-item ${index === data.length - 1 ? 'border-0' : ''}`}
                >
                  <img className="max-w-47" src={step.image} alt={step.title} />
                  <p className="black-medium m-0 maxw-230 text-start ms-3 black-medium Lh-23">
                    <strong>{step.title}</strong> <br />
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

     </>
  );
}
