"use client";
import { useState } from "react";
import {
  House,
  Briefcase,
  User,
  ScrollText,
  BookText,
  Search as SearchIcon,
  ChevronDown,
} from "lucide-react";

export default function Navsub() {
  const navLinks = [
    { href: "#", label: "Dashboard", icon: <House className="w-4 h-4" /> },
    { href: "#", label: "Listings", icon: <Briefcase className="w-4 h-4" /> },
    { href: "#", label: "Users", icon: <User className="w-4 h-4" /> },
    { href: "#", label: "Request", icon: <BookText className="w-4 h-4" /> },
    { href: "#", label: "Applications", icon: <ScrollText className="w-4 h-4" /> },
  ];

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(navLinks[0]);

  const handleSelect = (item: (typeof navLinks)[number]) => {
    setSelected(item);
    setOpen(false);
    window.location.href = item.href;
  };

  return (
    <div className="border-b-2 bg-white">
      <div className="mx-5 px-6 py-2">
        {/* ROW: links (left) + search (right) */}
        <div className="flex items-center gap-3 w-full">
          {/* DESKTOP: spread links across the left side as one unified row */}
          <div className="hidden md:flex flex-1 items-center justify-between">
            {navLinks.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 hover:font-semibold transition"
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          {/* MOBILE: custom select with icons (sits beside search) */}
          <div className="md:hidden flex items-center gap-3 w-full">
            {/* dropdown */}
            <div className="relative shrink-0 w-40">
              <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between border rounded-md px-3 py-2 text-gray-700 bg-white shadow-sm"
              >
                <span className="flex items-center gap-2">
                  {selected.icon}
                  {selected.label}
                </span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {open && (
                <div className="absolute mt-1 w-full bg-white border rounded-md shadow-lg z-50 overflow-hidden">
                  {navLinks.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleSelect(item)}
                      className="w-full flex items-center gap-2 px-3 py-2 text-left text-gray-700 hover:bg-gray-100"
                    >
                      {item.icon}
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* search (mobile grows to fill remaining space) */}
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search listings, users here..."
                className="w-full border rounded-md pl-10 pr-3 py-2 text-sm text-black shadow-sm focus:outline-none"
              />
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
                <SearchIcon className="w-5 h-5" />
              </span>
            </div>
          </div>

          {/* DESKTOP: search fixed width on the right */}
          <div className="relative hidden md:block w-80">
            <input
              type="text"
              placeholder="Search listings, users here..."
              className="w-full border rounded-md pl-10 pr-3 py-2 text-sm text-black shadow-sm focus:outline-none"
            />
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
              <SearchIcon className="w-5 h-5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
