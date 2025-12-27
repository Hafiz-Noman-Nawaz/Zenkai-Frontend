import React, { useContext, useState } from "react";
import PageWrapper from "../components/layout/PageWrapper";
import { AuthContext } from "../context/AuthContext";
import Button from "../components/ui/Button";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [requestStatus, setRequestStatus] = useState("idle"); // idle | pending | success

  const handleAdminRequest = () => {
    setRequestStatus("pending");

    // TODO: Connect to Backend (POST /api/admin/request)
    // Send { userId: user._id }

    setTimeout(() => {
      setRequestStatus("success");
    }, 1500);
  };

  return (
    <PageWrapper className="max-w-4xl px-6 mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white font-heading">
          My Dashboard
        </h1>
        <p className="text-zenkai-muted">Welcome back, {user?.name}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* User Info Card */}
        <div className="col-span-1 p-6 border bg-zenkai-primary rounded-xl border-zenkai-border h-fit">
          <div className="flex items-center justify-center w-20 h-20 mb-4 text-2xl font-bold text-white rounded-full bg-zenkai-accent">
            {user?.name?.charAt(0)}
          </div>
          <h3 className="text-xl font-bold">{user?.name}</h3>
          <p className="mb-4 text-sm text-zenkai-muted">{user?.email}</p>
          <div className="inline-block px-3 py-1 text-xs capitalize border rounded-full bg-zenkai-dark border-zenkai-border text-zenkai-highlight">
            Role: {user?.role}
          </div>

          {user?.role !== "admin" && (
            <div className="pt-6 mt-8 border-t border-zenkai-border">
              <h4 className="mb-2 text-sm font-semibold">Admin Access</h4>
              {requestStatus === "success" ? (
                <div className="p-3 text-sm text-green-400 rounded bg-green-900/20">
                  Request Sent! Waiting for Super Admin approval.
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-zenkai-muted">
                    Want to sell on Zenkai? Request access below.
                  </p>
                  <Button
                    variant="outline"
                    className="w-full text-xs"
                    onClick={handleAdminRequest}
                    disabled={requestStatus === "pending"}
                  >
                    {requestStatus === "pending"
                      ? "Sending..."
                      : "Request Admin Role"}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Order History */}
        <div className="col-span-1 md:col-span-2 bg-zenkai-primary p-6 rounded-xl border border-zenkai-border min-h-[400px]">
          <h3 className="mb-6 text-xl font-bold">Order History</h3>

          {/* Empty State */}
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <span className="mb-4 text-4xl">📦</span>
            <p className="text-zenkai-muted">
              You haven't placed any orders yet.
            </p>
            <Button variant="ghost" className="mt-4">
              Start Shopping
            </Button>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Dashboard;
