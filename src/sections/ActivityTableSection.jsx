import React from "react";

const ActivityTableSection = () => {
  const activities = [
    {
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Nature/Sightseeing",
      time: "2-3 Hours",
    },
    {
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Airlines Standard",
      time: "2-3 Hours",
    },
    {
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Airlines Standard",
      time: "2-3 Hours",
    },
    {
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Airlines Standard",
      time: "2-3 Hours",
    },
    {
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Airlines Standard",
      time: "2-3 Hours",
    },
    {
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Airlines Standard",
      time: "2-3 Hours",
    },
    {
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Airlines Standard",
      time: "2-3 Hours",
    },
    {
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Airlines Standard",
      time: "2-3 Hours",
    },
    {
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Airlines Standard",
      time: "2-3 Hours",
    },
    {
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Airlines Standard",
      time: "2-3 Hours",
    },
  ];

  return (
    <div className="mt-12 border border-[#4B3AE2]/50 rounded-2xl p-6 bg-white shadow-sm">
      {/* ===== Header ===== */}
      <h3 className="text-xl font-bold text-gray-900 mb-4">
        Activity <span className="text-[#6E74FF]">Table</span>
      </h3>

      {/* ===== Table ===== */}
      <div className="overflow-x-auto rounded-2xl">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left rounded-tl-2xl font-semibold w-[20%]">
                City
              </th>
              <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left font-semibold w-[40%]">
                Activity
              </th>
              <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left font-semibold w-[25%]">
                Type
              </th>
              <th className="bg-[#4B3AE2] text-white py-3 px-4 text-left rounded-tr-2xl font-semibold w-[15%]">
                Time Required
              </th>
            </tr>
          </thead>
          <tbody>
            {activities.map((a, i) => (
              <tr
                key={i}
                className={`${
                  i % 2 === 0 ? "bg-[#F5F1FF]" : "bg-white"
                } border-b border-gray-200`}
              >
                <td className="py-3 px-4 text-gray-800">{a.city}</td>
                <td className="py-3 px-4 text-gray-800">{a.activity}</td>
                <td className="py-3 px-4 text-gray-800">{a.type}</td>
                <td className="py-3 px-4 text-gray-800">{a.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ===== Terms & Conditions ===== */}
      <div className="mt-8">
        <h3 className="text-lg font-bold text-gray-900">
          Terms and <span className="text-[#6E74FF]">Conditions</span>
        </h3>
        <a
          href="#"
          className="block mt-2 text-sm text-[#4B3AE2] hover:underline"
        >
          View all terms and conditions
        </a>
      </div>
    </div>
  );
};

export default ActivityTableSection;
