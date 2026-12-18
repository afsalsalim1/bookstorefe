
import React from "react";
import { useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full">

        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
            <span className="text-6xl text-green-600">✓</span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-green-600 mb-3">
          Payment Successful!
        </h1>

        <p className="text-gray-600 mb-6">
          Your payment has been completed successfully.
          Thank you for your purchase!
        </p>

        {/* Payment Details */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <p className="text-gray-500 text-sm">
            Payment Status
          </p>
          <p className="text-green-600 font-semibold text-lg">
            Completed
          </p>
        </div>

        {/* Buttons */}
        <button
          onClick={() => navigate("/")}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold mb-3"
        >
          Continue Shopping
        </button>

        <button
          onClick={() => navigate("/my-books")}
          className="w-full border border-gray-300 hover:bg-gray-100 py-3 rounded-lg font-semibold"
        >
          View My Books
        </button>

      </div>
    </div>
  );
};

export default PaymentSuccess;