import Sales from "./Sales";
import SidePanel from "./SidePanel";

export default function GeneralSales() {
  return (
    <section className="flex flex-col md:flex-row gap-10 max-w-8xl  my-2 px-6 mx-auto  ">
      {/* Sales takes ~2/3 */}
      <div className="w-full md:w-2/3">
        <Sales />
      </div>

      {/* SidePanel takes ~1/3 */}
      <div className="w-full md:w-1/3">
        <SidePanel />
      </div>
    </section>
  );
}
