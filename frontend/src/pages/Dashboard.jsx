import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, CircleDashed, Clock3, ListTodo } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { getDashboardStats, getTasks } from "../services/taskService";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError("");
      try {
        const [statsResponse, tasksResponse] = await Promise.all([
          getDashboardStats(),
          getTasks(),
        ]);
        setStats(statsResponse);
        setTasks(tasksResponse || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const recentTasks = useMemo(() => tasks.slice(0, 6), [tasks]);

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-8">
        <PageHeader
          label="Overview"
          title="Dashboard"
          description="Track team delivery, focus, and execution health in one place."
        />

        {error ? (
          <div className="tf-card p-4 text-sm" style={{ color: "#6E473B", borderColor: "#A78D78" }}>
            {error}
          </div>
        ) : null}

        {loading ? (
          <p className="text-sm" style={{ color: "#6E473B" }}>
            Loading dashboard...
          </p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard title="Total Tasks" value={stats?.totalTasks ?? 0} icon={ListTodo} />
              <StatCard title="Pending" value={stats?.pendingTasks ?? 0} icon={Clock3} />
              <StatCard title="In Progress" value={stats?.inProgressTasks ?? 0} icon={CircleDashed} />
              <StatCard title="Completed" value={stats?.completedTasks ?? 0} icon={CheckCircle2} />
            </div>

            <div className="tf-card p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-medium" style={{ color: "#291C0E" }}>
                  Completion Rate
                </h2>
                <span className="text-sm font-semibold" style={{ color: "#6E473B" }}>
                  {stats?.completionPercentage ?? 0}%
                </span>
              </div>
              <div className="tf-progress-track">
                <div
                  className="tf-progress-fill"
                  style={{ width: `${stats?.completionPercentage ?? 0}%` }}
                />
              </div>
            </div>

            <div className="tf-card overflow-x-auto">
              <div className="px-6 py-4" style={{ borderBottom: "1px solid #BEB5A9" }}>
                <h2 className="font-medium" style={{ color: "#291C0E" }}>
                  Recent Tasks
                </h2>
              </div>
              <table className="min-w-full text-left text-sm">
                <thead style={{ backgroundColor: "#E1D4C2" }}>
                  <tr className="text-xs uppercase tracking-wide" style={{ color: "#6E473B" }}>
                    <th className="px-6 py-3.5">Title</th>
                    <th className="px-6 py-3.5">Priority</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5">Assignee</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTasks.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-10 text-center" style={{ color: "#A78D78" }}>
                        No tasks available.
                      </td>
                    </tr>
                  ) : (
                    recentTasks.map((task) => (
                      <tr
                        key={task.id}
                        className="transition last:border-0 hover:opacity-90"
                        style={{ borderBottom: "1px solid #BEB5A9" }}
                      >
                        <td className="px-6 py-4 font-medium" style={{ color: "#291C0E" }}>
                          {task.title}
                        </td>
                        <td className="px-6 py-4" style={{ color: "#6E473B" }}>
                          {task.priority}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={task.status} />
                        </td>
                        <td className="px-6 py-4" style={{ color: "#6E473B" }}>
                          {task.assignedUserName || "Unassigned"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
}

export default Dashboard;
