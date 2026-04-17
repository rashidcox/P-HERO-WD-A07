
'use client';
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Text", value: 30, color: "#7C3AED" },   
  { name: "Call", value: 45, color: "#1F3D2B" },   
  { name: "Video", value: 25, color: "#2F855A" },  
];

const Analytics = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl">

        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-6">
          Friendship Analytics
        </h1>


        <div className="bg-white rounded-2xl shadow p-4 sm:p-6">
          <h2 className="text-green-800 font-medium mb-4">
            By Interaction Type
          </h2>


          <div className="w-full h-[250px] sm:h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

        
          <div className="flex flex-wrap justify-center gap-6 mt-4 text-sm text-gray-600">
            {data.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                ></span>
                {item.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;