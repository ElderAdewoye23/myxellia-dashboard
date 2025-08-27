
"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import SalesValue from "@/components/SalesValue";


const data = [
  { name: "Jan", inflow: 20, revenue: 10, gmv: 30 },
  { name: "Feb", inflow: 25, revenue: 14, gmv: 20 },
  { name: "Mar", inflow: 18, revenue: 22, gmv: 25 },
  { name: "Apr", inflow: 30, revenue: 18, gmv: 28 },
  { name: "May", inflow: 45, revenue: 20, gmv: 40 },
  { name: "Jun", inflow: 22, revenue: 30, gmv: 35 },
  { name: "Jul", inflow: 33, revenue: 28, gmv: 32 },
  { name: "Aug", inflow: 38, revenue: 22, gmv: 29 },
  { name: "Sep", inflow: 40, revenue: 26, gmv: 36 },
];

  


export default function Sales () {

    return(
      <div className="bg-white shadow rounded-lg p-3 w-full">
  <div className="flex justify-between items-center gap-3">
    <div>
      <h2 className="text-lg font-semibold mb-2">Sales Overview</h2>
      <p className="text-sm text-gray-500 mb-4">Showing overview Jan 2022 - Sep 2022</p>
    </div>
    <button className="border border-gray-400 rounded-full px-5 py-2 text-sm font-medium">
      View Transactions
    </button>
  </div>

  <div className="flex items-center gap-3 justify-end text-gray-500 mb-3">
    <p className="hover:bg-gray-200 px-3 py-1.5 rounded-lg hover:font-medium">1 Week</p>
    <p className="hover:bg-gray-200 px-3 py-1.5 rounded-lg hover:font-medium">1 Month</p>
    <p className="hover:bg-gray-200 px-3 py-1.5 rounded-lg hover:font-medium">1 Year</p>
  </div>

  <hr className="mb-4" />

  <div className="flex flex-col md:flex-row gap-4">
    {/* Chart */}
    <div className="w-full md:w-2/3 flex items-center gap-2 border">
      <button className="bg-gray-200 w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-300">
        {"<"}
      </button>

      <div className="flex-1 h-64 md:h-80 ">
        <ResponsiveContainer width="80%" height="70%">
          <BarChart data={data} barGap={8}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="inflow" fill="#2563eb" radius={[4, 4, 0, 0]} />
            <Bar dataKey="revenue" fill="#16a34a" radius={[4, 4, 0, 0]} />
            <Bar dataKey="gmv" fill="#dc2626" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <button className="bg-gray-200 w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-300">
        {">"}
      </button>
    </div>

    {/* SalesValue Cards */}
    <div className="w-full md:w-1/3 ">
   
      <SalesValue />
    </div>
  </div>
</div>

    )
}