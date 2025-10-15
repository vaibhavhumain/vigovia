import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import ItineraryForm from "./components/ItineraryForm";
import ItineraryPreview from "./components/ItineraryPreview";
import PreviewPage from "./pages/PreviewPage";

function App() {
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);

  const handleGenerate = (data) => {
    setTrip(data);
    navigate("/preview", { state: { trip: data } });
  };

  return (
    <Routes>
      {/* -------- Home / Builder Page -------- */}
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-gray-100 pb-16">
            <header className="bg-gradient-to-r from-[#5D4AE7] to-[#7B61FF] text-white py-6 shadow">
              <h1 className="text-center text-2xl font-semibold tracking-wide">
                Multi-Day Itinerary Builder
              </h1>
              <p className="text-center text-sm opacity-80">
                Build your tour plan and preview/download the PDF
              </p>
            </header>

            <main className="container mx-auto px-4 mt-4">
              <ItineraryForm onGenerate={handleGenerate} />
            </main>
          </div>
        }
      />

      {/* -------- Live Preview Page -------- */}
      <Route path="/preview" element={<PreviewPage />} />
    </Routes>
  );
}

export default App;
