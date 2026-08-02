import { useEffect, useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import UserTable from "../components/UserTable";
import UserModal from "../components/UserModal";
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from "../services/userService";

function Users() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const loadUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getUsers();
      setUsers(response || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const query = searchTerm.toLowerCase();
    return users.filter(
      (user) =>
        user.name?.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query),
    );
  }, [searchTerm, users]);

  const handleSaveUser = async (payload) => {
    setSaveLoading(true);
    setError("");
    try {
      if (editingUser) {
        await updateUser(editingUser.id, payload);
      } else {
        await createUser(payload);
      }
      setIsModalOpen(false);
      setEditingUser(null);
      await loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save user.");
    } finally {
      setSaveLoading(false);
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await deleteUser(id);
      await loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete user.");
    }
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader
          label="People"
          title="Users"
          description="Manage team members and access roles with a single source of truth."
          action={
            <button
              type="button"
              className="tf-btn-primary inline-flex items-center gap-2"
              onClick={() => {
                setEditingUser(null);
                setIsModalOpen(true);
              }}
            >
              <Plus size={16} />
              Add User
            </button>
          }
        />

        <div className="tf-card p-4">
          <div className="relative max-w-md">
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
              placeholder="Search by name or email"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>

        {error ? (
          <div className="tf-card p-4 text-sm" style={{ color: "#6E473B" }}>
            {error}
          </div>
        ) : null}

        {loading ? (
          <p className="text-sm" style={{ color: "#6E473B" }}>
            Loading users...
          </p>
        ) : (
          <UserTable
            users={filteredUsers}
            onEdit={(user) => {
              setEditingUser(user);
              setIsModalOpen(true);
            }}
            onDelete={handleDeleteUser}
          />
        )}
      </div>

      <UserModal
        isOpen={isModalOpen}
        editingUser={editingUser}
        loading={saveLoading}
        onClose={() => {
          setIsModalOpen(false);
          setEditingUser(null);
        }}
        onSave={handleSaveUser}
      />
    </MainLayout>
  );
}

export default Users;
