
'use client';
import { useState } from "react";


const timelineData = [
  { type: "Meetup", name: "Tom Baker", date: "March 29, 2026", icon: "🤝" },
  { type: "Text", name: "Sarah Chen", date: "March 28, 2026", icon: "💬" },
  { type: "Meetup", name: "Olivia Martinez", date: "March 26, 2026", icon: "🤝" },
  { type: "Video", name: "Aisha Patel", date: "March 23, 2026", icon: "📹" },
  { type: "Meetup", name: "Sarah Chen", date: "March 21, 2026", icon: "🤝" },
  { type: "Call", name: "Marcus Johnson", date: "March 19, 2026", icon: "📞" },
  { type: "Meetup", name: "Aisha Patel", date: "March 17, 2026", icon: "🤝" },
  { type: "Text", name: "Olivia Martinez", date: "March 13, 2026", icon: "💬" },
  { type: "Call", name: "Lisa Nakamura", date: "March 11, 2026", icon: "📞" },
  { type: "Call", name: "Sarah Chen", date: "March 11, 2026", icon: "📞" },
  { type: "Video", name: "Marcus Johnson", date: "March 6, 2026", icon: "📹" },
  { type: "Video", name: "Ryan O'Brien", date: "February 24, 2026", icon: "📹" },
];

const Timeline = () => {
  const [filter, setFilter] = useState("All");

 
  const filteredData =
    filter === "All"
      ? timelineData
      : timelineData.filter((item) => item.type === filter);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
          Timeline
        </h1>


        <div className="mb-6">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 border rounded-lg bg-white text-gray-600 focus:outline-none"
          >
            <option value="All">All</option>
            <option value="Meetup">Meetup</option>
            <option value="Call">Call</option>
            <option value="Text">Text</option>
            <option value="Video">Video</option>
          </select>
        </div>


        <div className="space-y-4">
          {filteredData.length > 0 ? (
            filteredData.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <div className="text-2xl">{item.icon}</div>

                <div>
                  <p className="text-gray-800 font-medium">
                    <span className="text-green-600 font-semibold">
                      {item.type}
                    </span>{" "}
                    with {item.name}
                  </p>
                  <p className="text-sm text-gray-500">{item.date}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center">No data found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Timeline;