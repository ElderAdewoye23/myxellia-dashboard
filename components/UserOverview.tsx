"use client"


import {User} from "lucide-react"


export default function UserOverview () {

    const usersOverview = [
  { label: "Total Users", value: "20.7K" },
  { label: "Riders", value: "8.5K" },
  { label: "Subscribers", value: "7.5K" },
];

    return(
        
      <div className="shadow rounded-lg p-2 bg-white">
        
       <div className="flex items-center justify-between rounded-tr-lg rounded-tl-lg p-2  bg-gray-100">
         <h2 className="text-lg font-semibold mb-3 flex items-center">
          <span className="px-1 text-indigo-700"> <User /></span>
          <span className="text-sm font-medium"> Users Overview</span>
          </h2>
        <p className="px-1 text-indigo-500 font-medium text-xs"> View all {">"}</p>
       </div>
        <div className="space-y-2 flex items-center justify-between ">
          {usersOverview.map((item, index) => (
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