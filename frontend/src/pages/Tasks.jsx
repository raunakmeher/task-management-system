import { useEffect, useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import TaskTable from "../components/TaskTable";
import TaskModal from "../components/TaskModal";
import CommentSection from "../components/comments/CommentSection";
import TaskHistory from "../components/TaskHistory";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import {
  assignTask,
  createTask,
  getTasks,
  updateTaskStatus,
} from "../services/taskService";
import {
  assignTaskRequest,
  createTaskRequest,
  updateStatusRequest,
} from "../services/changeRequestService";
import { getUsers } from "../services/userService";

function Tasks() {
  const { isAdmin } = useAuth();
  const { showToast } = useToast();
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [assigneeFilter, setAssigneeFilter] = useState("ALL");

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [tasksResponse, usersResponse] = await Promise.all([getTasks(), getUsers()]);
      setTasks(tasksResponse || []);
      setUsers(usersResponse || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const query = searchTerm.toLowerCase();
      const matchesSearch =
        task.title?.toLowerCase().includes(query) ||
        task.assignedUserName?.toLowerCase().includes(query);
      const matchesStatus = statusFilter === "ALL" || task.status === statusFilter;
      const matchesPriority = priorityFilter === "ALL" || task.priority === priorityFilter;
      const matchesAssignee =
        assigneeFilter === "ALL" || String(task.assignedUserId) === assigneeFilter;
      return matchesSearch && matchesStatus && matchesPriority && matchesAssignee;
    });
  }, [tasks, searchTerm, statusFilter, priorityFilter, assigneeFilter]);

  const handleCreateTask = async (payload) => {
    setSaving(true);
    setError("");
    try {
      if (isAdmin) {
        await createTask(payload);
        showToast("Task created successfully.");
      } else {
        await createTaskRequest(payload);
        showToast("Request submitted successfully.");
      }
      setIsTaskModalOpen(false);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit task request.");
    } finally {
      setSaving(false);
    }
  };

  const handleAssignTask = async (taskId, userId) => {
    setError("");
    try {
      if (isAdmin) {
        await assignTask(taskId, userId);
        showToast("Task assigned successfully.");
      } else {
        await assignTaskRequest({ taskId, assigneeId: userId });
        showToast("Request submitted successfully.");
      }
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit assignment request.");
    }
  };

  const handleStatusChange = async (taskId, status) => {
    setError("");
    try {
      if (isAdmin) {
        await updateTaskStatus(taskId, status);
        showToast("Task status updated.");
      } else {
        await updateStatusRequest({ taskId, status });
        showToast("Request submitted successfully.");
      }
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit status request.");
    }
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader
          label="Execution"
          title="Tasks"
          description="Track backlog, ownership, and status transitions across the team."
          action={
            <button
              type="button"
              className="tf-btn-primary inline-flex items-center gap-2"
              onClick={() => setIsTaskModalOpen(true)}
            >
              <Plus size={16} />
              {isAdmin ? "Add Task" : "Request Task"}
            </button>
          }
        />

        {!isAdmin ? (
          <div className="tf-card p-4 text-sm" style={{ color: "#6E473B" }}>
            Changes you make here are submitted as requests and require admin approval.
          </div>
        ) : null}

        <div className="tf-card flex flex-col gap-3 p-4 md:flex-row md:items-center">
          <div className="relative w-full md:max-w-sm">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: "#A78D78" }}
            />
            <input
              className="tf-input"
              style={{ paddingLeft: "3.25rem" }}
              placeholder="Search by title or user"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
          <select
            className="tf-input md:w-auto"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="PENDING">PENDING</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="COMPLETED">COMPLETED</option>
          </select>
          <select
            className="tf-input md:w-auto"
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
          >
            <option value="ALL">All Priority</option>
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>
          <select
            className="tf-input md:w-auto"
            value={assigneeFilter}
            onChange={(event) => setAssigneeFilter(event.target.value)}
          >
            <option value="ALL">All Users</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>

        {error ? (
          <div className="tf-card p-4 text-sm" style={{ color: "#6E473B" }}>
            {error}
          </div>
        ) : null}

        {loading ? (
          <p className="text-sm" style={{ color: "#6E473B" }}>
            Loading tasks...
          </p>
        ) : (
          <TaskTable
            tasks={filteredTasks}
            users={users}
            onAssign={handleAssignTask}
            onStatusChange={handleStatusChange}
            isAdmin={isAdmin}
            onViewComments={(task) => setSelectedTask(task)}
          />
        )}
      </div>

      {selectedTask ? (
        <div className="fixed inset-0 z-50 flex justify-end" style={{ backgroundColor: "rgba(41,28,14,0.35)" }}>
          <button
            type="button"
            className="flex-1"
            onClick={() => setSelectedTask(null)}
            aria-label="Close comments drawer"
          />
          <aside
            className="h-full w-full max-w-2xl overflow-y-auto p-6 shadow-xl"
            style={{ backgroundColor: "#FAF7F2", borderLeft: "1px solid #BEB5A9" }}
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                  Task Details
                </p>
                <h2 className="mt-1 text-lg font-semibold" style={{ color: "#291C0E" }}>
                  {selectedTask.title}
                </h2>
                <p className="text-sm" style={{ color: "#6E473B" }}>
                  {selectedTask.description || "No description available."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTask(null)}
                className="rounded-lg p-2"
                style={{ color: "#291C0E", border: "1px solid #BEB5A9" }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border p-3" style={{ borderColor: "#BEB5A9", backgroundColor: "#FFFFFF" }}>
                <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                  Priority
                </p>
                <p className="mt-1 text-sm font-medium" style={{ color: "#291C0E" }}>
                  {selectedTask.priority}
                </p>
              </div>
              <div className="rounded-lg border p-3" style={{ borderColor: "#BEB5A9", backgroundColor: "#FFFFFF" }}>
                <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                  Status
                </p>
                <p className="mt-1 text-sm font-medium" style={{ color: "#291C0E" }}>
                  {selectedTask.status?.replaceAll("_", " ")}
                </p>
              </div>
              <div className="rounded-lg border p-3" style={{ borderColor: "#BEB5A9", backgroundColor: "#FFFFFF" }}>
                <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                  Due Date
                </p>
                <p className="mt-1 text-sm font-medium" style={{ color: "#291C0E" }}>
                  {selectedTask.dueDate || "—"}
                </p>
              </div>
            </div>

            <CommentSection taskId={selectedTask.id} />
            <TaskHistory taskId={selectedTask.id} />
          </aside>
        </div>
      ) : null}

      <TaskModal
        isOpen={isTaskModalOpen}
        users={users}
        loading={saving}
        isAdmin={isAdmin}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleCreateTask}
      />
    </MainLayout>
  );
}

export default Tasks;
