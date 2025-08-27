"use client"

import {Calculator,SlidersHorizontal,
  ReceiptText,
  ChartColumnBig,} from "lucide-react"

  type BudgetModalProps = {
  budgetOpen: boolean;
  setBudgetOpen: (open: boolean) => void;
};


export default function BudgetModal ({budgetOpen, setBudgetOpen}: BudgetModalProps) {

const budgetModal = [
    {
      icon: <SlidersHorizontal className="text-blue-500" />,
      text: "Set up annual budgets by account category",
      subText:
        "Allocate funds across income and expense lines with full visibility",
    },
    {
      icon: <ReceiptText className="text-green-500" />,
      text: "Track actuals vs budget in real time",
      subText:
        "See how your community is performing against plan, month by month",
    },
    {
      icon: <ChartColumnBig className="text-purple-500" />,
      text: "Adjust figures and forecast with ease",
      subText:
        "Edit amounts, apply percentage changes or roll forward last year's data all in one place",
    },
  ];

    return (
        <div
                  onClick={() => setBudgetOpen(false)}
                  className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white rounded-2xl shadow-xl w-[420px] max-w-[90%] overflow-hidden"
                  >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-8 flex flex-col items-center">
                      <Calculator className="size-10 mb-2" />
                      <h2 className="text-lg font-semibold">Budget Management</h2>
                    </div>
        
                    {/* Content */}
                    <div className="p-6 space-y-5">
                      {budgetModal.map((budget, index) => (
                        <div key={index} className="flex items-start gap-4">
                          {budget.icon}
                          <div>
                            <h3 className="font-semibold text-gray-900 text-sm">
                              {budget.text}
                            </h3>
                            <p className="text-gray-500 text-xs mt-1">
                              {budget.subText}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
        
                    {/* Footer Button */}
                    <div className="px-6 pb-6">
                      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition">
                        Create Budget
                      </button>
                    </div>
                  </div>
                </div>
    )
}