import React from "react";

const PaymentAndVisaSection = ({ trip }) => {
  // If user didn't fill payment plan, show empty array fallback
  const paymentPlan = trip?.paymentPlan || [];

  // If you want to extend later: totalAmount, paxCount, etc.
  const totalAmount = trip?.totalAmount || "₹9,00,000";
  const paxInfo = trip?.paxInfo || "For 3 Pax (Inclusive Of GST)";
  const tcsInfo = trip?.tcsInfo || "Not Collected";

  return (
    <div className="mt-12 bg-white rounded-2xl shadow-sm border border-[#4B3AE2]/40">
      {/* ===== Header Contact Info ===== */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-6 pt-6 text-xs text-gray-700">
        <div>
          <p className="font-semibold text-gray-900">Vigovia Tech Pvt. Ltd</p>
          <p>
            Registered Office: Hd-109 Cinnabar Hills, Links Business Park,
            Karnataka, India.
          </p>
        </div>
        <div className="mt-3 sm:mt-0">
          <p>
            <span className="font-semibold">Phone:</span> +91-9504061112
          </p>
          <p>
            <span className="font-semibold">Email ID:</span>{" "}
            <a
              href="mailto:Utkarsh@Vigovia.Com"
              className="text-[#4B3AE2] hover:underline"
            >
              Utkarsh@Vigovia.Com
            </a>
          </p>
          <p>
            <span className="font-semibold">CIN:</span> U79110KA2024PTC191890
          </p>
        </div>
        <div className="mt-4 sm:mt-0 text-center sm:text-right">
          <img
            src="/vigovia_logo.jpg"
            alt="Vigovia Logo"
            className="w-24 mx-auto sm:ml-auto"
          />
        </div>
      </div>

      {/* ===== Payment Plan ===== */}
      <div className="mt-6 border-t border-gray-200">
        <div className="px-6 py-4">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Payment <span className="text-[#6E74FF]">Plan</span>
          </h3>

          {/* Total + TCS Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-[#F8F6FF] border border-[#4B3AE2]/40 rounded-xl flex justify-between p-4 items-center">
              <p className="font-semibold text-[#4B3AE2] text-sm">
                Total Amount
              </p>
              <p className="text-gray-900 font-medium text-sm">
                {totalAmount} {paxInfo}
              </p>
            </div>
            <div className="bg-[#F8F6FF] border border-[#4B3AE2]/40 rounded-xl flex justify-between p-4 items-center">
              <p className="font-semibold text-[#4B3AE2] text-sm">TCS</p>
              <p className="text-gray-900 font-medium text-sm">{tcsInfo}</p>
            </div>
          </div>

          {/* Payment Table */}
          <div className="overflow-x-auto rounded-2xl mt-6">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left rounded-tl-2xl font-semibold w-1/3">
                    Installment
                  </th>
                  <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left font-semibold w-1/3">
                    Amount
                  </th>
                  <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left rounded-tr-2xl font-semibold w-1/3">
                    Due Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {paymentPlan.length > 0 ? (
                  paymentPlan.map((p, i) => (
                    <tr
                      key={i}
                      className={`${
                        i % 2 === 0 ? "bg-[#F7F3FF]" : "bg-white"
                      } border-b border-gray-200`}
                    >
                      <td className="py-3 px-4 text-gray-800">
                        {p.installment || `Installment ${i + 1}`}
                      </td>
                      <td className="py-3 px-4 text-gray-800">
                        {p.amount || "-"}
                      </td>
                      <td className="py-3 px-4 text-gray-800">
                        {p.dueDate || "-"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={3}
                      className="text-center py-4 text-gray-500 italic"
                    >
                      No payment plan data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ===== Visa Details ===== */}
      <div className="border-t border-gray-200 px-6 py-6">
        <h3 className="text-lg font-bold text-gray-900 mb-3">
          Visa <span className="text-[#6E74FF]">Details</span>
        </h3>

        <div className="border border-[#4B3AE2]/40 rounded-xl p-4 flex flex-col sm:flex-row justify-between text-sm bg-[#F9F8FF]">
          <p>
            <span className="font-semibold text-gray-800">Visa Type:</span>{" "}
            {trip?.visaType || "123456"}
          </p>
          <p>
            <span className="font-semibold text-gray-800">Validity:</span>{" "}
            {trip?.visaValidity || "123456"}
          </p>
          <p>
            <span className="font-semibold text-gray-800">
              Processing Date:
            </span>{" "}
            {trip?.visaProcessingDate || "123456"}
          </p>
        </div>
      </div>

      {/* ===== CTA Footer ===== */}
      <div className="text-center border-t border-gray-200 py-8">
        
        <button className="bg-[#4B3AE2] text-white px-8 py-3 rounded-full font-medium hover:bg-[#6C55F6] transition-all shadow-md">
          Book Now
        </button>
      </div>
    </div>
  );
};

export default PaymentAndVisaSection;
