import { useState, useEffect } from "react";

const KitchenGardenCheckoutSummary = ({ selectedPlan, coupon }) => {
  const [subtotal, setSubtotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    console.log("selectedPlan?.prices", selectedPlan);
    const baseAmount = selectedPlan.amount;
    let discountAmount = 0;

    if (coupon) {
      if (coupon.type === "Flat") {
        discountAmount = Number(coupon.value);
      } else if (coupon.type === "Percentage") {
        discountAmount = (baseAmount * Number(coupon.value)) / 100;
      }
    }

    const finalTotal = baseAmount - discountAmount;
    setSubtotal(baseAmount);
    setDiscount(discountAmount);
    setTotal(finalTotal > 0 ? finalTotal : 0);
  }, [selectedPlan, coupon]);
  return (
    <div className="py-4">
      <div className="d-flex justify-content-between gap-2 mb-2">
        <span>Subtotal</span>
        <span>₹ {Math.round(subtotal)}</span>
      </div>
      {/* 
      <div className="d-flex justify-content-between gap-2 mb-2">
        <span>Shipping</span>
        <span className="text-muted">Enter shipping address</span>
      </div> */}

      {discount > 0 && (
        <div className="d-flex justify-content-between gap-2 mb-2">
          <span>
            Discount {coupon?.type === "Percentage" ? `(${coupon.value}%)` : ""}
          </span>
          <span className="text-success">- ₹ {Math.round(discount)}</span>
        </div>
      )}

      {/* <div className="d-flex justify-content-between gap-2 mb-2">
        <span>
          Estimated taxes
          <span className="text-muted" data-bs-toggle="tooltip" title="Tax calculated at checkout.">?</span>
        </span>
        <span>₹ 0</span>
      </div> */}

      <div className="d-flex justify-content-between gap-2 fw-bold">
        <span>Total</span>
        <span>₹ {Math.round(total)}</span>
      </div>
    </div>
  );
};

export default KitchenGardenCheckoutSummary;
