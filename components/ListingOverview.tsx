"use client"


import {House} from "lucide-react"


export default function ListingOverview () {

const listingsOverview = [
  { label: "Total ", value: "1.8K "},
  { label: "Active ", value: "80" },
  { label: "Archived ", value: "1K" },
];

    return(
 <div className="shadow rounded-lg p-2 bg-white">

       <div className="flex items-center justify-between rounded-tr-lg rounded-tl-lg p-2 mb-3 bg-gray-100">
         <h2 className="text-lg font-semibold mb-3 flex items-center">
          <span className="px-1 text-indigo-700"> <House /></span>
          <span className="text-sm font-medium"> Listings Overview</span>
          </h2>
        <p className="px-1 text-indigo-500 font-medium text-xs"> View all {">"}</p>
       </div>

        <div className="space-y-2 flex items-center justify-between">
          {listingsOverview.map((item, index) => (
            <table key={index} className="">
              <tbody>
                <tr>
                <th>
                  {item.label}
                </th>
              </tr>
              
              <tr>
                <td className="text-lg font-bold">{item.value}</td>
              </tr>
              </tbody>
            </table>
          ))}
        </div>
      </div>
    )
}