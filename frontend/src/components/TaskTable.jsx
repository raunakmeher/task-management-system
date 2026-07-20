import { MessageSquare, UserPlus } from "lucide-react";
import PriorityBadge from "./PriorityBadge";
import StatusBadge from "./StatusBadge";

function TaskTable({
  tasks,
  users,
  onAssign,
  onStatusChange,
  isAdmin,
  onViewComments,
}) {
  const selectClass = "rounded-xl px-2.5 py-1.5 text-xs outline-none";
  const selectStyle = {
    border: "1px solid #BEB5A9",
    backgroundColor: "#FAF7F2",
    color: "#291C0E",
  };

  return (
    <div className="tf-card overflow-x-auto">
      <table className="min-w-[920px] w-full text-left">
        <thead style={{ borderBottom: "1px solid #BEB5A9", backgroundColor: "#E1D4C2" }}>
          <tr className="text-xs uppercase tracking-wide" style={{ color: "#6E473B" }}>
            <th className="px-5 py-3.5">Title</th>
            <th className="px-5 py-3.5">Priority</th>
            <th className="px-5 py-3.5">Status</th>
            <th className="px-5 py-3.5">Due Date</th>
            <th className="px-5 py-3.5">Assigned User</th>
            <th className="px-5 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-5 py-10 text-center text-sm" style={{ color: "#A78D78" }}>
                No tasks found.
              </td>
            </tr>
          ) : (
            tasks.map((task) => (
              <tr
                key={task.id}
                className="text-sm transition last:border-0 hover:opacity-90"
                style={{ borderBottom: "1px solid #BEB5A9" }}
              >
                <td className="px-5 py-4 font-medium" style={{ color: "#291C0E" }}>
                  {task.title}
                </td>
                <td className="px-5 py-4">
                  <PriorityBadge priority={task.priority} />
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={task.status} />
                </td>
                <td className="px-5 py-4" style={{ color: "#6E473B" }}>
                  {task.dueDate}
                </td>
                <td className="px-5 py-4" style={{ color: "#6E473B" }}>
                  {task.assignedUserName || "Unassigned"}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      className="rounded-xl px-2.5 py-1.5 text-xs"
                      style={selectStyle}
                      onClick={() => onViewComments(task)}
                    >
                      <span className="inline-flex items-center gap-1">
                        <MessageSquare size={14} />
                        Comments
                      </span>
                    </button>
                    <select
                      className={selectClass}
                      style={selectStyle}
                      value={task.status}
                      onChange={(event) => onStatusChange(task.id, event.target.value)}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="IN_PROGRESS">IN_PROGRESS</option>
                      <option value="COMPLETED">COMPLETED</option>
                    </select>
                    <select
                      className={selectClass}
                      style={selectStyle}
                      defaultValue=""
                      onChange={(event) => {
                        if (event.target.value) {
                          onAssign(task.id, Number(event.target.value));
                          event.target.value = "";
                        }
                      }}
                    >
                      <option value="" disabled>
                        {isAdmin ? "Assign" : "Request Assign"}
                      </option>
                      {users.map((user) => (
                        <option key={user.id} value={user.id}>
                          {user.name}
                        </option>
                      ))}
                    </select>
                    <div
                      className="rounded-xl p-2"
                      style={{
                        border: "1px solid #BEB5A9",
                        backgroundColor: "#E1D4C2",
                        color: "#6E473B",
                      }}
                      title={isAdmin ? "Assign user" : "Request assignment"}
                    >
                      <UserPlus size={16} />
                    </div>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;
