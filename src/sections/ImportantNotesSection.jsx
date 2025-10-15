import React from "react";

const ImportantNotesSection = () => {
  const notes = [
    {
      point: "Airlines Standard Policy",
      detail:
        "In case of visa rejection, visa fees or any other non-cancellable component cannot be reimbursed at any cost.",
    },
    {
      point: "Flight/Hotel Cancellation",
      detail:
        "In case of visa rejection, visa fees or any other non-cancellable component cannot be reimbursed at any cost.",
    },
    {
      point: "Trip Insurance",
      detail:
        "In case of visa rejection, visa fees or any other non-cancellable component cannot be reimbursed at any cost.",
    },
    {
      point: "Hotel Check-In & Check Out",
      detail:
        "In case of visa rejection, visa fees or any other non-cancellable component cannot be reimbursed at any cost.",
    },
    {
      point: "Visa Rejection",
      detail:
        "In case of visa rejection, visa fees or any other non-cancellable component cannot be reimbursed at any cost.",
    },
  ];

  return (
    <div className="mt-12">
      <h3 className="text-xl font-bold text-gray-900 mb-4">
        Important <span className="text-[#6E74FF]">Notes</span>
      </h3>

      <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left rounded-tl-2xl font-semibold w-1/3">
                Point
              </th>
              <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left rounded-tr-2xl font-semibold">
                Details
              </th>
            </tr>
          </thead>
          <tbody>
            {notes.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-[#F9F7FF]" : "bg-white"}>
                <td className="py-3 px-4 font-medium text-gray-800 border-b border-gray-100">
                  {row.point}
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

export default ImportantNotesSection;
