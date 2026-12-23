import { useState } from "react";

import DashboardLayout from "../components/dashboard/DashboardLayout";
import StatsCards from "../components/dashboard/StatsCards";
import RecentLinks from "../components/dashboard/RecentLinks";
import CreateLinkModal from "../components/dashboard/CreateLinkModal";

function Dashboard() {
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleCreated = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <DashboardLayout onCreateClick={() => setCreateModalOpen(true)}>
      <StatsCards refreshKey={refreshKey} />

      <div className="mt-8">
        <RecentLinks
          refreshKey={refreshKey}
          onCreateClick={() => setCreateModalOpen(true)}
        />
      </div>

      <CreateLinkModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreated={handleCreated}
      />
    </DashboardLayout>
  );
}

export default Dashboard;