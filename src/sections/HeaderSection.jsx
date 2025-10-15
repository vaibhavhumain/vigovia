import React from "react";
import {
  FaPlaneDeparture,
  FaPlaneArrival,
  FaHotel,
  FaCar,
  FaBus,
} from "react-icons/fa";

const HeaderSection = ({ trip }) => (
  <div className="text-center">
    <img
      src="/vigovia_logo.jpg"
      alt="Logo"
      className="w-32 mx-auto mt-4 mb-2"
    />

    <div
      className="mx-4 mt-6 rounded-2xl text-white text-center py-10 shadow-lg"
      style={{
        background: "linear-gradient(to right, #4D8CFD, #6E74FF, #7B61FF)",
      }}
    >
      {/* --- Updated Line: User Name Display --- */}
      <h1 className="text-2xl font-semibold mb-1">
        Hi, {trip.user?.name || "Traveler"}!
      </h1>

      <h2 className="text-3xl sm:text-4xl font-bold mb-3">
        {trip.title || "Trip Itinerary"}
      </h2>

      <div
        style={{
          backgroundColor: "rgba(255,255,255,0.25)",
          padding: "6px 18px",
          borderRadius: "9999px",
          display: "inline-block",
          marginBottom: "12px",
          fontSize: "0.9rem",
          fontWeight: 500,
        }}
      >
        {trip.days?.length || 0} Days / {Math.max((trip.days?.length || 1) - 1, 0)} Nights
      </div>

      <div className="flex justify-center gap-5 text-lg opacity-90 mt-1">
        <FaPlaneDeparture />
        <FaPlaneArrival />
        <FaHotel />
        <FaCar />
        <FaBus />
      </div>
    </div>
  </div>
);

export default HeaderSection;
