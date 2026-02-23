import { MetricsGrid } from "../../components/organisms/MetricsGrid";
import { QuickActions } from "../../components/organisms/QuickActions";
import { LocationCard } from "../../components/organisms/LocationCard";
import { RecentActivityTable } from "../../components/organisms/RecentActivityTable";

export default function Dashboard() {
  return (
    <>
      <MetricsGrid />
      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8">
        {/* Left Column */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          <QuickActions />
          <LocationCard />
        </div>

        {/* Right Column: Recent Activity Table */}
        <RecentActivityTable />
      </div>
    </>
  );
}
