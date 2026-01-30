import React from "react";
import { useRazorpay } from "react-razorpay";

const Payment = () => {
  const { error, isLoading, Razorpay } = useRazorpay();

  const handlePayment = () => {
    const options = {
      key: "rzp_test_HKCAwYtLt0rwQe",
      amount: 50000,
      currency: "INR",
      name: "Test Company",
      description: "Test Transaction",
      order_id: "", // from backend
      handler: function (response) {





        console.log(response);
        alert("Payment Successful!");
      },
      prefill: {
        name: "hi",
        email: "tlikhil@gmail.com",
        contact: "9747360170",
      },
      theme: {
        color: "#F37254",
      },
    };

    const razorpayInstance = new Razorpay(options);
    razorpayInstance.open();
  };

  return (
    <div>
      <h1>Payment</h1>
      {isLoading && <p>Loading Razorpay...</p>}
      {error && <p>Error Loading Razorpay: {error}</p>}
      <button onClick={handlePayment} disabled={isLoading}>
        Pay Now
      </button>
    </div>
  );
};

export default Payment;
