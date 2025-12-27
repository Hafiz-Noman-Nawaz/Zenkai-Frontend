import React from "react";
import { Link } from "react-router-dom";
import PageWrapper from "../../components/layout/PageWrapper";
import Button from "../../components/ui/Button";

const StatCard = ({ title, value }) => (
  <div className="p-6 border bg-zenkai-primary rounded-xl border-zenkai-border">
    <h3 className="mb-2 text-sm tracking-wider uppercase text-zenkai-muted">
      {title}
    </h3>
    <p className="text-3xl font-bold text-white">{value}</p>
  </div>
);

const AdminDashboard = () => {
  return (
    <PageWrapper className="px-6 mx-auto max-w-7xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white font-heading">
          Admin Overview
        </h1>

        {/* NEW: Navigation Button */}
        <Link to="/admin/products">
          <Button>Manage Products →</Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 mb-12 md:grid-cols-3">
        <StatCard title="Total Orders" value="124" />
        <StatCard title="Total Revenue" value="$4,250" />
        <StatCard title="Pending Requests" value="3" />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="p-6 border bg-zenkai-primary rounded-xl border-zenkai-border h-96">
          <h3 className="mb-4 text-xl font-bold text-white">Recent Orders</h3>
          <div className="mt-20 text-sm text-center text-zenkai-muted">
            No recent orders found.
          </div>
        </div>
        <div className="p-6 border bg-zenkai-primary rounded-xl border-zenkai-border h-96">
          <h3 className="mb-4 text-xl font-bold text-white">Inventory Alert</h3>
          <div className="mt-20 text-sm text-center text-zenkai-muted">
            Stock levels are healthy.
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default AdminDashboard;
