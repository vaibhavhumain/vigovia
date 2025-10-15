import React from "react";

const TripInfoSection = ({ trip }) => (
  <div className="mx-4 mt-6 border border-[#7B61FF] rounded-2xl p-4 text-sm">
    <div className="grid grid-cols-1 sm:grid-cols-5 text-center gap-4 font-medium">
      <div>
        <p className="text-gray-700 font-semibold">From</p>
        <p className="text-gray-900">{trip.departureFrom || "-"}</p>
      </div>
      <div>
        <p className="text-gray-700 font-semibold">Departure</p>
        <p className="text-gray-900">{trip.departureDate || "-"}</p>
      </div>
      <div>
        <p className="text-gray-700 font-semibold">Arrival</p>
        <p className="text-gray-900">{trip.arrivalDate || "-"}</p>
      </div>
      <div>
        <p className="text-gray-700 font-semibold">Destination</p>
        <p className="text-gray-900">{trip.destination || "-"}</p>
      </div>
      <div>
        <p className="text-gray-700 font-semibold">Travellers</p>
        <p className="text-gray-900">{trip.travelers || "-"}</p>
      </div>
    </div>
  </div>
);

export default TripInfoSection;
