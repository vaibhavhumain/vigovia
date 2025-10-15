import React from "react";

const ScopeOfServiceSection = () => {
  const services = [
    {
      service: "Flight Tickets and Hotel Vouchers",
      detail: "Delivered 3 days post full payment.",
    },
    {
      service: "Web Check-In",
      detail: "Boarding pass delivery via email/WhatsApp.",
    },
    {
      service: "Support",
      detail: "Chat support – response time: 4 hours.",
    },
    {
      service: "Cancellation Support",
      detail: "Provided.",
    },
    {
      service: "Trip Support",
      detail: "Response time: 5 minutes.",
    },
  ];

  return (
    <div className="mt-12">
      <h3 className="text-xl font-bold text-gray-900 mb-4">
        Scope Of <span className="text-[#6E74FF]">Service</span>
      </h3>

      <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left rounded-tl-2xl font-semibold w-1/3">
                Service
              </th>
              <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left rounded-tr-2xl font-semibold">
                Details
              </th>
            </tr>
          </thead>
          <tbody>
            {services.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-[#F9F7FF]" : "bg-white"}>
                <td className="py-3 px-4 font-medium text-gray-800 border-b border-gray-100">
                  {row.service}
                </td>
                <td className="py-3 px-4 text-gray-700 border-b border-gray-100 leading-relaxed">
                  {row.detail}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ScopeOfServiceSection;
