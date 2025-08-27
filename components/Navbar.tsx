"use client";

import {
  CircleStar,
  Bell,
  Calculator,
  CalendarDays,
  MessageSquare,
  Menu,
  X,
  
} from "lucide-react";
import { useState } from "react";
import BudgetModal from "./BudgetModal";
import ProfileModal from "./ProfileModal";
import CalenderModal from "./CalenderModal"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-navbar shadow-md sticky top-0 z-50">
        <div className="flex justify-between items-center text-white px-6 py-4">
          {/* Logo */}
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
            <CircleStar className="text-blue-400" />
            <span className="text-white">myxellia</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-5">
              <Bell className="cursor-pointer w-6 h-6 hover:text-blue-400 transition" />

              {/* Budget Trigger */}
              <Calculator
                onClick={() => setBudgetOpen(true)}
                className="cursor-pointer w-6 h-6 hover:text-blue-400 transition"
              />

              <CalendarDays onClick={() => setCalendarOpen(true)}
  className="cursor-pointer w-6 h-6 hover:text-blue-400 transition" />
              <MessageSquare className="cursor-pointer w-6 h-6 hover:text-blue-400 transition" />
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center shadow-md"
              >
                <span className="font-semibold text-sm text-black">D</span>
              </button>

              {profileOpen && (
                <ProfileModal profileOpen={profileOpen} setProfileOpen={setProfileOpen} />
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="focus:outline-none"
            >
              {menuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="flex flex-col items-center gap-6 py-4 text-white bg-navbar md:hidden border-t-2 border-gray-700">
            <div className="flex gap-5">
              <Bell className="w-6 h-6 cursor-pointer hover:text-blue-400" />
              <Calculator
                onClick={() => setBudgetOpen(!budgetOpen)}
                className="w-6 h-6 cursor-pointer hover:text-blue-400"
              />
              <CalendarDays
              onClick={() => setCalendarOpen(!calendarOpen)}
              className="w-6 h-6 cursor-pointer hover:text-blue-400" />
              <MessageSquare className="w-6 h-6 cursor-pointer hover:text-blue-400" />
            </div>
             
    {/* Mobile Profile */}
<div className="relative">
  <button
    onClick={() => setProfileOpen(!profileOpen)}
    className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center shadow-md"
  >
    <span className="font-semibold text-sm text-black">D</span>
  </button>

  {profileOpen && (
   <ProfileModal profileOpen={profileOpen} setProfileOpen={setProfileOpen} />
  )}
</div>

          </div>
        )}
      </nav>

      {/* BUDGET MODAL */}
      {budgetOpen && (
       <BudgetModal budgetOpen={budgetOpen} setBudgetOpen={setBudgetOpen} />
      )}

      {/* CALENDER MODAL */}

      {
      calendarOpen && (
        <CalenderModal calendarOpen={calendarOpen} setCalendarOpen={setCalendarOpen} />
      )
      }

    </>
  );
}
