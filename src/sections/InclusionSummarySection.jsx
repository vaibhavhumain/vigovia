import React from "react";

const InclusionSummarySection = ({ trip }) => {
  const inclusions = trip?.inclusions?.length
    ? trip.inclusions
    : [
        // fallback if no inclusions provided
        {
          category: "Flight",
          count: "2",
          details: "All Flights Mentioned",
          status: "Awaiting Confirmation",
        },
        {
          category: "Tourist Tax",
          count: "2",
          details:
            "Yotel (Singapore), Oakwood (Sydney), Mercure (Cairns), Novotel (Gold Coast), Holiday Inn (Melbourne)",
          status: "Awaiting Confirmation",
        },
        {
          category: "Hotel",
          count: "2",
          details: "Airport To Hotel - Hotel To Attractions - Day Trips If Any",
          status: "Included",
        },
      ];

  return (
    <div className="mt-12 border border-[#4B3AE2]/60 rounded-2xl p-6 bg-white shadow-sm">
      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 mb-4">
        Inclusion <span className="text-[#6E74FF]">Summary</span>
      </h3>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left rounded-tl-2xl font-semibold w-[18%]">
                Category
              </th>
              <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left font-semibold w-[10%]">
                Count
              </th>
              <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left font-semibold w-[52%]">
                Details
              </th>
              <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left rounded-tr-2xl font-semibold w-[20%]">
                Status / Comments
              </th>
            </tr>
          </thead>
          <tbody>
            {inclusions.map((row, i) => (
              <tr
                key={i}
                className={`${
                  i % 2 === 0 ? "bg-[#F9F7FF]" : "bg-white"
                } border-b border-gray-200`}
              >
                <td className="py-3 px-4 font-medium text-gray-800">
                  {row.category || "—"}
                </td>
                <td className="py-3 px-4 text-gray-800">
                  {row.count || "—"}
                </td>
                <td className="py-3 px-4 text-gray-700 leading-relaxed">
                  {row.details || "—"}
                </td>
                <td className="py-3 px-4 text-gray-700 font-medium">
                  {row.status || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Transfer Policy Note */}
      <div className="mt-3 text-xs text-gray-700 leading-relaxed">
        <p className="font-semibold">
          Transfer Policy (Refundable Upon Claim)
        </p>
        <p>
          If any transfer is delayed beyond 15 minutes, customers may book an
          app-based or radio taxi and claim a refund for that specific leg.
        </p>
      </div>

      {/* Footer Contact */}
      <div className="mt-8 flex flex-col sm:flex-row sm:justify-between sm:items-start text-xs text-gray-700 border-t border-gray-200 pt-4">
        <div className="mb-3 sm:mb-0">
          <p className="font-semibold text-gray-900">Vigovia Tech Pvt. Ltd.</p>
          <p>
            Registered Office: Hd-109 Cinnabar Hills, Links Business Park,
            Karnataka, India.
          </p>
        </div>

        <div>
          <p>
            <span className="font-semibold">Phone:</span> +91-9504061112
          </p>
          <p>
            <span className="font-semibold">Email ID:</span>{" "}
            <a href="mailto:Utkarsh@Vigovia.Com" className="text-[#4B3AE2]">
              Utkarsh@Vigovia.Com
            </a>
          </p>
          <p>
            <span className="font-semibold">CIN:</span> U79110KA2024PTC191890
          </p>
        </div>

        <div className="mt-4 sm:mt-0 text-right">
          <img
            src="/vigovia_logo.jpg"
            alt="Vigovia Logo"
            className="w-24 mx-auto sm:ml-auto sm:mr-0"
          />
        </div>
      </div>
    </div>
  );
};

export default InclusionSummarySection;
