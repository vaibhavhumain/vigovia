import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ItineraryPreview from "../components/ItineraryPreview";
import { generatePDF } from "../utils/generatePDF";

const PreviewPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const trip = location.state?.trip;

  if (!trip) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center text-gray-600">
        <h2 className="text-xl font-semibold mb-4">No itinerary data found</h2>
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700 transition-all"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleDownload = () => {
    generatePDF("pdf-content", `${trip.title || "Trip"}_Itinerary.pdf`);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header Buttons */}
      <div className="flex justify-between items-center px-6 py-4 border-b bg-white shadow-sm sticky top-0 z-50">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md font-medium hover:bg-gray-300 transition-all"
        >
          ← Back
        </button>

        <button
          onClick={handleDownload}
          className="px-5 py-2 bg-indigo-600 text-white rounded-md font-medium shadow hover:bg-indigo-700 transition-all"
        >
          Download / Print PDF
        </button>
      </div>

      {/* Preview Content */}
      <div id="pdf-content" className="pb-16">
        <ItineraryPreview trip={trip} />
      </div>
    </div>
  );
};

export default PreviewPage;
