"use client";


import UserOverview from "@/components/UserOverview"
import ListingOverview from "@/components/ListingOverview";





export default function SidePanel() {
  return (
    <div className=" flex flex-col gap-5  m-3 max-w-xs">
      {/* Listings Overview */}
     <div >
      <ListingOverview/>
     </div>

 {/* Users Overview */}
<div>
     <UserOverview />
     </div>
    </div>
  );
}
