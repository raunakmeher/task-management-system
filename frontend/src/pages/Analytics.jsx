import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import { getDashboardStats } from "../services/taskService";

function DistributionCard({ title, value, total, barColor }) {
  const percentage = total > 0 ? Math.round((value / total) * 100) : 0;

  return (
    <div className="tf-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm" style={{ color: "#6E473B" }}>
          {title}
        </p>
        <p className="text-sm font-medium" style={{ color: "#291C0E" }}>
          {percentage}%
        </p>
      </div>
      <p className="mt-2 text-2xl font-semibold" style={{ color: "#291C0E" }}>
        {value}
      </p>
      <div className="tf-progress-track mt-4">
        <div
          className="h-2 rounded-full"
          style={{ width: `${percentage}%`, backgroundColor: barColor }}
        />
      </div>
    </div>
  );
}

function Analytics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await getDashboardStats();
        setStats(response);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load analytics.");
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader
          label="Insights"
          title="Analytics"
          description="Understand throughput and completion trends with simple, readable metrics."
        />

        {error ? (
          <div className="tf-card p-4 text-sm" style={{ color: "#6E473B" }}>
            {error}
          </div>
        ) : null}

        {loading ? (
          <p className="text-sm" style={{ color: "#6E473B" }}>
            Loading analytics...
          </p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard title="Total Tasks" value={stats?.totalTasks ?? 0} />
              <StatCard title="Pending Tasks" value={stats?.pendingTasks ?? 0} />
              <StatCard title="In Progress Tasks" value={stats?.inProgressTasks ?? 0} />
              <StatCard title="Completed Tasks" value={stats?.completedTasks ?? 0} />
            </div>

            <div className="tf-card p-6">
              <h2 className="text-base font-medium" style={{ color: "#291C0E" }}>
                Completion Percentage
              </h2>
              <div className="mt-4 flex items-end justify-between">
                <span className="text-4xl font-semibold" style={{ color: "#291C0E" }}>
                  {(Math.round((stats?.completionPercentage ?? 0) * 100) / 100).toFixed(2)}%
                </span>
                <span className="text-sm" style={{ color: "#A78D78" }}>
                  Overall progress
                </span>
              </div>
              <div className="tf-progress-track mt-4">
                <div
                  className="tf-progress-fill"
                  style={{ width: `${stats?.completionPercentage ?? 0}%` }}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <DistributionCard
                title="Pending"
                value={stats?.pendingTasks ?? 0}
                total={stats?.totalTasks ?? 0}
                barColor="#D4B896"
              />
              <DistributionCard
                title="In Progress"
                value={stats?.inProgressTasks ?? 0}
                total={stats?.totalTasks ?? 0}
                barColor="#C9A89A"
              />
              <DistributionCard
                title="Completed"
                value={stats?.completedTasks ?? 0}
                total={stats?.totalTasks ?? 0}
                barColor="#9BA888"
              />
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
}

export default Analytics;
