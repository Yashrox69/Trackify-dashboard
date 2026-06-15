import "../styles/dashboard.css";

import Hero from "../components/dashboard/Hero";
import RevenueChart from "../components/dashboard/RevenueChart";
import PipelineCard from "../components/dashboard/PipelineCard";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import CustomerTable from "../components/dashboard/CustomerTable";
import RelationshipsCard from "../components/dashboard/RelationshipsCard";
import AiInsights from "../components/dashboard/AiInsights";

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="top-dashboard-grid">

        <Hero />

        <AiInsights />

      </div>

      <section className="stats-grid">

        <RevenueChart />

        <PipelineCard />

        <ActivityFeed />

      </section>

      <section className="bottom-grid">

        <CustomerTable />

        <RelationshipsCard />

      </section>

    </div>
  );
}

export default Dashboard;