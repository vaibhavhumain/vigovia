import React from "react";

const DaywiseSection = ({ trip }) => {
  const departureDate = new Date(trip.departureDate);

  const getFormattedDate = (index) => {
    if (isNaN(departureDate)) return "—";
    const current = new Date(departureDate);
    current.setDate(departureDate.getDate() + index);

    const day = current.getDate();
    const month = current.toLocaleString("default", { month: "long" });
    const suffix =
      day % 10 === 1 && day !== 11
        ? "st"
        : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
        ? "rd"
        : "th";

    return `${day}${suffix} ${month}`;
  };

  return (
    <div className="px-4 py-10 space-y-10">
      {trip.days?.map((day, i) => (
        <div
          key={i}
          className="relative flex flex-col md:flex-row items-stretch rounded-2xl border border-gray-200 shadow-sm bg-white overflow-hidden"
          style={{ pageBreakInside: "avoid" }}
        >
          {/* ===== Left Day Label (vertical purple strip) ===== */}
          <div className="flex items-center bg-[#3F2E8C] px-2 w-14 justify-center">
            <span
              className="transform -rotate-90 text-white font-semibold tracking-wide"
              style={{
                letterSpacing: "1px",
                fontSize: "14px",
                whiteSpace: "nowrap",
              }}
            >
              Day {i + 1}
            </span>
          </div>

          {/* ===== Right Main Section ===== */}
          <div className="flex-1 flex flex-col md:flex-row items-start md:items-center gap-8 p-6">
            {/* === Day Image + Date + Title === */}
            <div className="flex flex-col items-center text-center min-w-[140px]">
              <div className="relative">
                <img
                  src={day.image || "/day_placeholder.jpg"}
                  alt={`Day ${i + 1}`}
                  className="w-28 h-28 object-cover rounded-full border-4 border-white shadow-md"
                />
              </div>
              <h3 className="mt-3 text-[15px] font-semibold text-gray-900">
                {getFormattedDate(i)}
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-snug">
                {day.title || `Exploring ${trip.destination || "Destination"}`}
              </p>
            </div>

            {/* === Vertical Timeline === */}
            <div className="flex flex-col items-center mx-4">
              <div className="w-3 h-3 rounded-full bg-[#5D4AE7]"></div>
              <div className="w-0.5 h-16 bg-[#5D4AE7]"></div>
              <div className="w-3 h-3 rounded-full bg-[#5D4AE7]"></div>
              <div className="w-0.5 h-16 bg-[#5D4AE7]"></div>
              <div className="w-3 h-3 rounded-full bg-[#5D4AE7]"></div>
            </div>

            {/* === Morning / Afternoon / Evening === */}
            <div className="flex-1 grid grid-cols-[100px_1fr] gap-x-6 gap-y-3 text-sm leading-relaxed">
              {/* Morning */}
              <p className="font-semibold text-gray-800">Morning</p>
              <div className="text-gray-700">
                {day.morning ? (
                  <ul className="list-disc list-inside space-y-1">
                    {day.morning.split("\n").map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>—</p>
                )}
              </div>

              {/* Afternoon */}
              <p className="font-semibold text-gray-800">Afternoon</p>
              <div className="text-gray-700">
                {day.afternoon ? (
                  <ul className="list-disc list-inside space-y-1">
                    {day.afternoon.split("\n").map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>—</p>
                )}
              </div>

              {/* Evening */}
              <p className="font-semibold text-gray-800">Evening</p>
              <div className="text-gray-700">
                {day.evening ? (
                  <ul className="list-disc list-inside space-y-1">
                    {day.evening.split("\n").map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>—</p>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DaywiseSection;
