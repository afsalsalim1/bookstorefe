
import React from "react";
import { useNavigate } from "react-router-dom";

const PaymentCancel = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full">

        {/* Cancel Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
            <span className="text-6xl text-red-600">✕</span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-red-600 mb-3">
          Payment Cancelled!
        </h1>

        <p className="text-gray-600 mb-6">
          Your payment was cancelled. No amount has been
          charged through this checkout.
          You can try again whenever you're ready.
        </p>

        {/* Payment Status */}
        <div className="bg-red-50 rounded-lg p-4 mb-6">
          <p className="text-gray-500 text-sm">
            Payment Status
          </p>
          <p className="text-red-600 font-semibold text-lg">
            Cancelled
          </p>
        </div>

        {/* Buttons */}
        <button
          onClick={() => navigate("/")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold mb-3"
        >
          Continue Shopping
        </button>

        <button
          onClick={() => navigate(-1)}
          className="w-full border border-gray-300 hover:bg-gray-100 py-3 rounded-lg font-semibold"
        >
          Try Again
        </button>

      </div>
    </div>
  );
};

export default PaymentCancel;