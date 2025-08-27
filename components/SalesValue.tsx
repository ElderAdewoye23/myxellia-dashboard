"use client"


import {CircleArrowUp, CircleArrowDown} from "lucide-react"

export default function SalesValue(){

   const saleDigits = [
      {
        amount:"#120,000,000.00",
        status:"Total Inflow",
        icon:<CircleArrowUp className="size-3" />,
        percentage:"2.5%",
        color: "text-blue-700"
      },
      {
        amount:"#200,000,000.00",
        status:"Commission Revenue",
        icon:<CircleArrowUp className="size-3" />,
        percentage:"0.5%",
        color: "text-green-400"
      },
      {
        amount:"#50,000,000.00",
        status:"MRR",
        icon:<CircleArrowUp className="size-3"/>,
        percentage:"2.5%",
        color: "text-green-700"
      },
      {
        amount:"#100,000,000.00",
        status:"GMV",
        icon:<CircleArrowDown className="size-3" />,
        percentage:"0.5%",
        color: "text-red-700"
      }
    ]
    

    return(
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
  {saleDigits.map((item, idx) => (
    <div key={idx} className="border border-gray-200 p-1 rounded-lg shadow-sm flex flex-col justify-between">
      <h2 className={`${item.color} text-sm font-bold`}>{item.amount}</h2>
      <div className="flex items-center justify-between mt-1">
        <p className="text-xs font-medium text-gray-500">{item.status}</p>
        <div className="flex items-center gap-1">
          <span className={`${item.color} `}>{item.icon}</span>
          <span className={`${item.color} text-xs `}>{item.percentage}</span>
        </div>
      </div>
    </div>
  ))}
</div>


    )
}