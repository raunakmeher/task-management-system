import { useEffect, useState } from "react";

const initialState = {
  name: "",
  email: "",
  password: "",
  role: "",
};

function UserModal({ isOpen, onClose, onSave, editingUser, loading }) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingUser) {
      setFormData({
        name: editingUser.name || "",
        email: editingUser.email || "",
        password: "",
        role: editingUser.role || "",
      });
      return;
    }
    setFormData(initialState);
  }, [editingUser, isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(41,28,14,0.45)" }}>
      <div className="tf-card w-full max-w-lg p-6">
        <h2 className="text-lg font-semibold" style={{ color: "#291C0E" }}>
          {editingUser ? "Edit User" : "Create User"}
        </h2>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <input
            className="tf-input"
            placeholder="Name"
            value={formData.name}
            onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
            required
          />
          <input
            type="email"
            className="tf-input"
            placeholder="Email"
            value={formData.email}
            onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
            required
          />
          <input
            type="password"
            className="tf-input"
            placeholder={editingUser ? "Password (optional)" : "Password"}
            value={formData.password}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, password: event.target.value }))
            }
            required={!editingUser}
          />
          <input
            className="tf-input"
            placeholder="Role"
            value={formData.role}
            onChange={(event) => setFormData((prev) => ({ ...prev, role: event.target.value }))}
            required
          />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="tf-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="tf-btn-primary">
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UserModal;
