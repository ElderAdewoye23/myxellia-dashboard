
import GeneralSales from "@/components/GeneralSales";
import ImageCard from "@/components/ImageCard";
import Navbar from "@/components/Navbar"
import Navsub from "@/components/Navsub";


export default function Home() {
  return (
   <div className="bg-gray-100 min-h-screen">
     <Navbar />
     <Navsub />
     <main>
       {/* Welcome */}
        <h1 className="text-2xl font-bold mx-5 my-2 px-6 mb-2">Welcome, Ahmed</h1>

         {/* Sales  */}
        <GeneralSales/>
        <ImageCard />
     </main>
   </div>
  );
}
