import { useEffect, useState } from "react";

const initialState = {
  title: "",
  description: "",
  priority: "MEDIUM",
  status: "PENDING",
  dueDate: "",
  assignedUserId: "",
};

function TaskModal({ isOpen, onClose, onSave, users, loading }) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (!isOpen) {
      setFormData(initialState);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave({
      ...formData,
      assignedUserId: Number(formData.assignedUserId),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(41,28,14,0.45)" }}>
      <div className="tf-card w-full max-w-xl p-6">
        <h2 className="text-lg font-semibold" style={{ color: "#291C0E" }}>
          Create Task
        </h2>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <input
            className="tf-input"
            placeholder="Title"
            value={formData.title}
            onChange={(event) => setFormData((prev) => ({ ...prev, title: event.target.value }))}
            required
          />
          <textarea
            className="tf-input"
            placeholder="Description"
            rows={3}
            value={formData.description}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, description: event.target.value }))
            }
            required
          />
          <div className="grid gap-4 md:grid-cols-2">
            <select
              className="tf-input"
              value={formData.priority}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, priority: event.target.value }))
              }
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>
            <select
              className="tf-input"
              value={formData.status}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, status: event.target.value }))
              }
            >
              <option value="PENDING">PENDING</option>
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="COMPLETED">COMPLETED</option>
            </select>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="date"
              className="tf-input"
              value={formData.dueDate}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, dueDate: event.target.value }))
              }
              required
            />
            <select
              className="tf-input"
              value={formData.assignedUserId}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, assignedUserId: event.target.value }))
              }
              required
            >
              <option value="">Select assignee</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="tf-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="tf-btn-primary">
              {loading ? "Saving..." : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskModal;
