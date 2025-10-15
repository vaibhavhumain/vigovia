import React, { useState, useEffect } from "react";

const ItineraryForm = ({ onGenerate }) => {
  const input =
    "border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-[#4B3AE2] outline-none";
  const section = "bg-gray-50 p-5 rounded-xl border border-gray-200 mb-6";

  // ---------- Load from localStorage ----------
  const loadFromLocalStorage = () => {
    try {
      const saved = localStorage.getItem("itineraryFormData");
      return saved
        ? JSON.parse(saved)
        : {
            user: { name: "", email: "", phone: "" },
            title: "",
            departureFrom: "",
            departureDate: "",
            arrivalDate: "",
            destination: "",
            travelers: "",
            duration: "",
            hotel: { name: "", city: "", checkIn: "", checkOut: "", nights: "" },
            inclusions: [{ category: "", count: "", details: "", status: "" }],
            exclusions: "",
            paymentPlan: [
              { installment: "Booking Amount", amount: "", dueDate: "" },
            ],
            days: [],
          };
    } catch (err) {
      console.error("Error loading localStorage data:", err);
      return {
        user: { name: "", email: "", phone: "" },
        title: "",
        departureFrom: "",
        departureDate: "",
        arrivalDate: "",
        destination: "",
        travelers: "",
        duration: "",
        hotel: { name: "", city: "", checkIn: "", checkOut: "", nights: "" },
        inclusions: [{ category: "", count: "", details: "", status: "" }],
        exclusions: "",
        paymentPlan: [
          { installment: "Booking Amount", amount: "", dueDate: "" },
        ],
        days: [],
      };
    }
  };

  const [trip, setTrip] = useState(loadFromLocalStorage);

  // ---------- Auto-save to localStorage ----------
  useEffect(() => {
    localStorage.setItem("itineraryFormData", JSON.stringify(trip));
  }, [trip]);

  // ---------- Helpers ----------
  const setField = (path, value) => {
    const segs = path.split(".");
    const next = { ...trip };
    let cur = next;
    for (let i = 0; i < segs.length - 1; i++) {
      cur[segs[i]] = { ...cur[segs[i]] };
      cur = cur[segs[i]];
    }
    cur[segs[segs.length - 1]] = value;
    setTrip(next);
  };

  const addDay = () => {
    setTrip((t) => ({
      ...t,
      days: [
        ...t.days,
        {
          title: "",
          morning: "",
          afternoon: "",
          evening: "",
          transports: [],
        },
      ],
    }));
  };

  const removeDay = (index) => {
    setTrip((t) => ({ ...t, days: t.days.filter((_, i) => i !== index) }));
  };

  const updateDay = (index, field, value) => {
    const days = [...trip.days];
    days[index] = { ...days[index], [field]: value };
    setTrip({ ...trip, days });
  };

  const addTransport = (dayIdx) => {
    const days = [...trip.days];
    const list = days[dayIdx].transports || [];
    list.push({ type: "Flight", from: "", to: "", time: "", notes: "" });
    days[dayIdx].transports = list;
    setTrip({ ...trip, days });
  };

  const updateTransport = (dayIdx, segIdx, field, value) => {
    const days = [...trip.days];
    const list = [...(days[dayIdx].transports || [])];
    list[segIdx] = { ...list[segIdx], [field]: value };
    days[dayIdx].transports = list;
    setTrip({ ...trip, days });
  };

  const removeTransport = (dayIdx, segIdx) => {
    const days = [...trip.days];
    days[dayIdx].transports = (days[dayIdx].transports || []).filter(
      (_, i) => i !== segIdx
    );
    setTrip({ ...trip, days });
  };

  const addInstallment = () =>
    setTrip((t) => ({
      ...t,
      paymentPlan: [
        ...t.paymentPlan,
        { installment: "", amount: "", dueDate: "" },
      ],
    }));

  const updateInstallment = (idx, field, value) => {
    const paymentPlan = [...trip.paymentPlan];
    paymentPlan[idx] = { ...paymentPlan[idx], [field]: value };
    setTrip({ ...trip, paymentPlan });
  };

  const removeInstallment = (idx) =>
    setTrip((t) => ({
      ...t,
      paymentPlan: t.paymentPlan.filter((_, i) => i !== idx),
    }));

  const addInclusion = () => {
    setTrip((t) => ({
      ...t,
      inclusions: [
        ...t.inclusions,
        { category: "", count: "", details: "", status: "" },
      ],
    }));
  };

  const updateInclusion = (idx, field, value) => {
    const inclusions = [...trip.inclusions];
    inclusions[idx] = { ...inclusions[idx], [field]: value };
    setTrip({ ...trip, inclusions });
  };

  const removeInclusion = (idx) => {
    setTrip((t) => ({
      ...t,
      inclusions: t.inclusions.filter((_, i) => i !== idx),
    }));
  };

  const handleHotelDateChange = (field, value) => {
    const hotel = { ...trip.hotel, [field]: value };
    if (hotel.checkIn && hotel.checkOut) {
      const inD = new Date(hotel.checkIn);
      const outD = new Date(hotel.checkOut);
      const diff = Math.max(
        0,
        Math.ceil((outD - inD) / (1000 * 60 * 60 * 24))
      );
      hotel.nights = diff.toString();
    }
    setTrip({ ...trip, hotel });
  };

  const clearForm = () => {
    localStorage.removeItem("itineraryFormData");
    setTrip(loadFromLocalStorage());
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 max-w-6xl mx-auto mt-10 border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold text-[#4B3AE2]">
          Itinerary Builder
        </h2>
        <button
          onClick={clearForm}
          className="text-sm text-red-500 underline hover:text-red-600"
        >
          Clear Form
        </button>
      </div>

      {/* ===== User Details ===== */}
      <div className={section}>
        <h3 className="font-semibold text-[#4B3AE2] mb-3">User Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            className={input}
            placeholder="User Name"
            value={trip.user.name}
            onChange={(e) => setField("user.name", e.target.value)}
          />
          <input
            className={input}
            type="email"
            placeholder="Email (optional)"
            value={trip.user.email}
            onChange={(e) => setField("user.email", e.target.value)}
          />
          <input
            className={input}
            type="tel"
            placeholder="Phone (optional)"
            value={trip.user.phone}
            onChange={(e) => setField("user.phone", e.target.value)}
          />
        </div>
      </div>

      {/* ===== Tour Overview ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <input
          className={input}
          placeholder="Trip Title"
          value={trip.title}
          onChange={(e) => setField("title", e.target.value)}
        />
        <input
          className={input}
          placeholder="Departure From"
          value={trip.departureFrom}
          onChange={(e) => setField("departureFrom", e.target.value)}
        />
        <input
          className={input}
          type="date"
          placeholder="Departure Date"
          value={trip.departureDate}
          onChange={(e) => setField("departureDate", e.target.value)}
        />
        <input
          className={input}
          type="date"
          placeholder="Arrival Date"
          value={trip.arrivalDate}
          onChange={(e) => setField("arrivalDate", e.target.value)}
        />
        <input
          className={input}
          placeholder="Destination"
          value={trip.destination}
          onChange={(e) => setField("destination", e.target.value)}
        />
        <input
          className={input}
          type="number"
          placeholder="No. of Travellers"
          value={trip.travelers}
          onChange={(e) => setField("travelers", e.target.value)}
        />
        <input
          className={input}
          placeholder="Total Duration (e.g., 5D/4N)"
          value={trip.duration}
          onChange={(e) => setField("duration", e.target.value)}
        />
      </div>

      {/* ===== Hotel Details ===== */}
      <div className={section}>
        <h3 className="font-semibold text-[#4B3AE2] mb-3">Hotel Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            className={input}
            placeholder="Hotel Name"
            value={trip.hotel.name}
            onChange={(e) => setField("hotel.name", e.target.value)}
          />
          <input
            className={input}
            placeholder="City"
            value={trip.hotel.city}
            onChange={(e) => setField("hotel.city", e.target.value)}
          />
          <input
            className={input}
            type="number"
            placeholder="No. of Nights"
            value={trip.hotel.nights}
            onChange={(e) => setField("hotel.nights", e.target.value)}
          />
          <input
            className={input}
            type="date"
            placeholder="Check-in"
            value={trip.hotel.checkIn}
            onChange={(e) => handleHotelDateChange("checkIn", e.target.value)}
          />
          <input
            className={input}
            type="date"
            placeholder="Check-out"
            value={trip.hotel.checkOut}
            onChange={(e) => handleHotelDateChange("checkOut", e.target.value)}
          />
        </div>
      </div>

      {/* ===== Day-wise Itinerary ===== */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-[#4B3AE2]">Day-wise Itinerary</h3>
        <button
          type="button"
          onClick={addDay}
          className="bg-gradient-to-r from-[#5D4AE7] to-[#7B61FF] text-white px-4 py-2 rounded-md font-medium"
        >
          + Add Day
        </button>
      </div>

      {trip.days.map((day, idx) => (
        <div
          key={idx}
          className="bg-gray-50 p-4 mb-4 rounded-xl border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-[#4B3AE2]">Day {idx + 1}</h4>
            <button
              type="button"
              onClick={() => removeDay(idx)}
              className="text-red-600 text-sm hover:underline"
            >
              Remove day
            </button>
          </div>

          <input
            className={`${input} w-full mb-3`}
            placeholder="Day Title (e.g., Arrival & Hotel Check-in)"
            value={day.title}
            onChange={(e) => updateDay(idx, "title", e.target.value)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {["morning", "afternoon", "evening"].map((t) => (
              <input
                key={t}
                className={input}
                placeholder={`Plan for ${t}`}
                value={day[t]}
                onChange={(e) => updateDay(idx, t, e.target.value)}
              />
            ))}
          </div>

          {/* Transport (optional) */}
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <p className="font-medium text-gray-700">
                Flights / Transfers (optional)
              </p>
              <button
                type="button"
                onClick={() => addTransport(idx)}
                className="text-[#4B3AE2] text-sm font-medium hover:underline"
              >
                + Add segment
              </button>
            </div>

            {(day.transports || []).map((seg, sidx) => (
              <div
                key={sidx}
                className="grid grid-cols-1 sm:grid-cols-5 gap-3 mt-2"
              >
                <select
                  className={input}
                  value={seg.type}
                  onChange={(e) =>
                    updateTransport(idx, sidx, "type", e.target.value)
                  }
                >
                  <option>Flight</option>
                  <option>Transfer</option>
                  <option>Train</option>
                  <option>Ferry</option>
                  <option>Other</option>
                </select>
                <input
                  className={input}
                  placeholder="From"
                  value={seg.from}
                  onChange={(e) =>
                    updateTransport(idx, sidx, "from", e.target.value)
                  }
                />
                <input
                  className={input}
                  placeholder="To"
                  value={seg.to}
                  onChange={(e) =>
                    updateTransport(idx, sidx, "to", e.target.value)
                  }
                />
                <input
                  className={input}
                  type="text"
                  placeholder="Time (e.g., 09:15)"
                  value={seg.time}
                  onChange={(e) =>
                    updateTransport(idx, sidx, "time", e.target.value)
                  }
                />
                <div className="flex items-center gap-2">
                  <input
                    className={`${input} flex-1`}
                    placeholder="Notes / PNR / vehicle"
                    value={seg.notes}
                    onChange={(e) =>
                      updateTransport(idx, sidx, "notes", e.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => removeTransport(idx, sidx)}
                    className="text-red-600 text-xs whitespace-nowrap"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* ===== Inclusion Summary ===== */}
      <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-[#4B3AE2]">Inclusion Summary</h3>
          <button
            type="button"
            onClick={addInclusion}
            className="text-[#4B3AE2] text-sm font-medium hover:underline"
          >
            + Add Inclusion
          </button>
        </div>

        {trip.inclusions.map((inc, idx) => (
          <div
            key={idx}
            className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-3 bg-white p-3 rounded-lg border"
          >
            <input
              className={input}
              placeholder="Category"
              value={inc.category}
              onChange={(e) => updateInclusion(idx, "category", e.target.value)}
            />
            <input
              className={input}
              placeholder="Count"
              value={inc.count}
              onChange={(e) => updateInclusion(idx, "count", e.target.value)}
            />
            <input
              className={input}
              placeholder="Details"
              value={inc.details}
              onChange={(e) => updateInclusion(idx, "details", e.target.value)}
            />
            <div className="flex gap-2">
              <input
                className={`${input} flex-1`}
                placeholder="Status / Comments"
                value={inc.status}
                onChange={(e) => updateInclusion(idx, "status", e.target.value)}
              />
              <button
                type="button"
                onClick={() => removeInclusion(idx)}
                className="text-red-600 text-xs whitespace-nowrap"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Exclusions ===== */}
      <div className="mb-6">
        <h3 className="font-semibold text-[#4B3AE2] mb-2">Exclusions</h3>
        <textarea
          className={`${input} w-full h-28`}
          placeholder="Enter exclusions here"
          value={trip.exclusions}
          onChange={(e) => setField("exclusions", e.target.value)}
        />
      </div>

      {/* ===== Payment Plan ===== */}
      <div className={section}>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-[#4B3AE2]">Payment Plan</h3>
          <button
            type="button"
            onClick={addInstallment}
            className="text-[#4B3AE2] font-medium hover:underline"
          >
            + Add Installment
          </button>
        </div>

        {trip.paymentPlan.map((p, index) => (
          <div
            key={index}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-3"
          >
            <input
              className={input}
              placeholder="Installment Title"
              value={p.installment}
              onChange={(e) =>
                updateInstallment(index, "installment", e.target.value)
              }
            />
            <input
              className={input}
              type="number"
              placeholder="Amount"
              value={p.amount}
              onChange={(e) =>
                updateInstallment(index, "amount", e.target.value)
              }
            />
            <div className="flex gap-2">
              <input
                className={`${input} flex-1`}
                type="date"
                placeholder="Due Date"
                value={p.dueDate}
                onChange={(e) =>
                  updateInstallment(index, "dueDate", e.target.value)
                }
              />
              <button
                type="button"
                onClick={() => removeInstallment(index)}
                className="text-red-600 text-xs whitespace-nowrap"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Generate ===== */}
      <button
        type="button"
        onClick={() => onGenerate(trip)}
        className="w-full mt-6 bg-[#4B3AE2] hover:bg-[#6C55F6] text-white py-3 text-lg font-medium rounded-xl shadow-lg transition-all duration-200"
      >
        View / Generate PDF
      </button>
    </div>
  );
};

export default ItineraryForm;
