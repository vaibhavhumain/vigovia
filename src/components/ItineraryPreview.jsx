import React from "react";
import HeaderSection from "../sections/HeaderSection";
import TripInfoSection from "../sections/TripInfoSection";
import DaywiseSection from "../sections/DaywiseSection";
import FooterSection from "../sections/FooterSection";
import FlightSummarySection from "../sections/FlightSummarySection";
import HotelBookingSection from "../sections/HotelBookingSection";
import ImportantNotesSection from "../sections/ImportantNotesSection";
import ScopeOfServiceSection from "../sections/ScopeOfServiceSection";
import InclusionSummarySection from "../sections/InclusionSummarySection";
import ActivityTableSection from "../sections/ActivityTableSection";
import PaymentAndVisaSection from "../sections/PaymentAndVisaSection";
import FooterBrandSection from "../sections/FooterBrandSection";

const ItineraryPreview = ({ trip }) => {
  if (!trip) return null;

  return (
    <div
      id="pdf-content"
      className="max-w-4xl mx-auto mt-10 bg-white rounded-2xl shadow-2xl border border-gray-100 p-6"
    >
      <HeaderSection trip={trip} />
      <TripInfoSection trip={trip} />
      <DaywiseSection trip={trip} />
      <FooterSection trip={trip} />
      <FlightSummarySection trip={trip} />
      <HotelBookingSection trip={trip} />
      <ImportantNotesSection />
      <ScopeOfServiceSection />
      <InclusionSummarySection trip={trip} />
      <ActivityTableSection />
      <PaymentAndVisaSection trip={trip}/>
      <FooterBrandSection />
    </div>
  );
};

export default ItineraryPreview;
