import React from "react";

const FlightSummarySection = ({ trip }) => {
  const flights = trip.days.flatMap((d) => d.transports || []);
  if (!flights.length) return null;
  return (
    <div className="mt-10">
      <h3 className="text-xl font-bold text-gray-900 mb-4">
        Flight <span className="text-[#6E74FF]">Summary</span>
      </h3>
      <div className="space-y-3">
        {flights.map((t, i) => (
          <div
            key={i}
            className="border border-[#bcbafc] rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between bg-white shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="bg-[#6E74FF]/10 border border-[#6E74FF] text-[#4B3AE2] font-semibold px-3 py-1.5 rounded-md text-sm">
                {trip.departureDate
                  ? new Date(trip.departureDate).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "2-digit",
                    })
                  : "-"}
              </div>
              <p className="font-semibold text-gray-900">
                {t.type === "Flight"
                  ? `${t.type} ${t.notes ? `(${t.notes})` : ""}`
                  : t.type}
              </p>
            </div>
            <p className="text-sm text-gray-700 mt-1 sm:mt-0">
              From <strong>{t.from || "-"}</strong> to{" "}
              <strong>{t.to || "-"}</strong>{" "}
              {t.time && <span className="text-gray-500">({t.time})</span>}
            </p>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-2">
        Note: All Flights Include Meals, Seat Choice (Excluding XL), and
        20kg/25kg Checked Baggage.
      </p>
    </div>
  );
};

export default FlightSummarySection;
