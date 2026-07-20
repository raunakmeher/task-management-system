import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, CircleDashed, Clock3, ListTodo, XCircle } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { getMyRequests } from "../services/changeRequestService";
import { getDashboardStats, getTasks } from "../services/taskService";

function RequestSummaryCard({ title, value, icon: Icon, onClick, accent }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="tf-card w-full p-5 text-left transition hover:opacity-90"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em]" style={{ color: "#A78D78" }}>
            {title}
          </p>
          <p className="mt-2 text-3xl font-semibold" style={{ color: "#291C0E" }}>
            {value}
          </p>
        </div>
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
          style={{ backgroundColor: accent, color: "#291C0E", border: "1px solid #BEB5A9" }}
        >
          <Icon size={20} strokeWidth={2} />
        </div>
      </div>
    </button>
  );
}

function Dashboard() {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError("");
      try {
        const requests = [getDashboardStats(), getTasks()];
        if (!isAdmin) {
          requests.push(getMyRequests());
        }
        const responses = await Promise.all(requests);
        setStats(responses[0]);
        setTasks(responses[1] || []);
        if (!isAdmin) {
          setMyRequests(responses[2] || []);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [isAdmin]);

  const recentTasks = useMemo(() => tasks.slice(0, 6), [tasks]);

  const requestSummary = useMemo(() => {
    return {
      pending: myRequests.filter((request) => request.approvalStatus === "PENDING").length,
      approved: myRequests.filter((request) => request.approvalStatus === "APPROVED").length,
      rejected: myRequests.filter((request) => request.approvalStatus === "REJECTED").length,
    };
  }, [myRequests]);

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

            {!isAdmin ? (
              <div className="space-y-4">
                <h2 className="font-medium" style={{ color: "#291C0E" }}>
                  Requests Summary
                </h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  <RequestSummaryCard
                    title="Pending Requests"
                    value={requestSummary.pending}
                    icon={Clock3}
                    accent="#D4B896"
                    onClick={() => navigate("/my-requests", { state: { statusFilter: "PENDING" } })}
                  />
                  <RequestSummaryCard
                    title="Approved Requests"
                    value={requestSummary.approved}
                    icon={CheckCircle2}
                    accent="#9BA888"
                    onClick={() => navigate("/my-requests", { state: { statusFilter: "APPROVED" } })}
                  />
                  <RequestSummaryCard
                    title="Rejected Requests"
                    value={requestSummary.rejected}
                    icon={XCircle}
                    accent="#C9A89A"
                    onClick={() => navigate("/my-requests", { state: { statusFilter: "REJECTED" } })}
                  />
                </div>
              </div>
            ) : null}

            <div className="tf-card p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-medium" style={{ color: "#291C0E" }}>
                  Completion Rate
                </h2>
                <span className="text-sm font-semibold" style={{ color: "#6E473B" }}>
                  {(Math.round((stats?.completionPercentage ?? 0) * 100) / 100).toFixed(2)}%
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
