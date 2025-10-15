import React from "react";

const HotelBookingsSection = ({ trip }) => {
  if (!trip.hotel?.name) return null;
  return (
    <div className="mt-10">
      <h3 className="text-xl font-bold text-gray-900 mb-3">
        Hotel <span className="text-[#6E74FF]">Bookings</span>
      </h3>

      <div className="overflow-x-auto border border-[#6E74FF]/30 rounded-2xl">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-[#4B3AE2] text-white">
            <tr>
              {["City", "Check In", "Check Out", "Nights", "Hotel Name"].map(
                (h) => (
                  <th
                    key={h}
                    className="py-3 px-4 text-left font-semibold whitespace-nowrap"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            <tr className="odd:bg-white even:bg-gray-50">
              <td className="py-2 px-4">{trip.hotel.city}</td>
              <td className="py-2 px-4">{trip.hotel.checkIn}</td>
              <td className="py-2 px-4">{trip.hotel.checkOut}</td>
              <td className="py-2 px-4">{trip.hotel.nights}</td>
              <td className="py-2 px-4">{trip.hotel.name}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul className="list-decimal text-xs text-gray-600 mt-3 pl-5 space-y-0.5">
        <li>All Hotels Are Tentative And Can Be Replaced With Similar.</li>
        <li>Breakfast Included For All Hotel Stays.</li>
        <li>All Hotels Will Be 4★ And Above Category.</li>
        <li>A Maximum Occupancy Of 2 People/Room Is Allowed In Most Hotels.</li>
      </ul>
    </div>
  );
};

export default HotelBookingsSection;
