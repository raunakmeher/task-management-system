import { useEffect, useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import TaskTable from "../components/TaskTable";
import TaskModal from "../components/TaskModal";
import {
  assignTask,
  createTask,
  getTasks,
  updateTaskStatus,
} from "../services/taskService";
import { getUsers } from "../services/userService";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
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
      const matchesTitle = task.title?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "ALL" || task.status === statusFilter;
      const matchesPriority = priorityFilter === "ALL" || task.priority === priorityFilter;
      const matchesAssignee =
        assigneeFilter === "ALL" || String(task.assignedUserId) === assigneeFilter;
      return matchesTitle && matchesStatus && matchesPriority && matchesAssignee;
    });
  }, [tasks, searchTerm, statusFilter, priorityFilter, assigneeFilter]);

  const handleCreateTask = async (payload) => {
    setSaving(true);
    setError("");
    try {
      await createTask(payload);
      setIsTaskModalOpen(false);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create task.");
    } finally {
      setSaving(false);
    }
  };

  const handleAssignTask = async (taskId, userId) => {
    try {
      await assignTask(taskId, userId);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to assign task.");
    }
  };

  const handleStatusChange = async (taskId, status) => {
    try {
      await updateTaskStatus(taskId, status);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update task status.");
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
              Add Task
            </button>
          }
        />

        <div className="tf-card flex flex-col gap-3 p-4 md:flex-row md:items-center">
          <div className="relative w-full md:max-w-sm">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: "#A78D78" }}
            />
            <input
<<<<<<< Updated upstream
              className="tf-input pl-9"
=======
              className="tf-input"
              style={{ paddingLeft: "3rem" }}
>>>>>>> Stashed changes
              placeholder="Search by title"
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
          />
        )}
      </div>

      <TaskModal
        isOpen={isTaskModalOpen}
        users={users}
        loading={saving}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleCreateTask}
      />
    </MainLayout>
  );
}

export default Tasks;
