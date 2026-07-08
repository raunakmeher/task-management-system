import { Pencil, Trash2 } from "lucide-react";

function UserTable({ users, onEdit, onDelete, readOnly = false }) {
  return (
    <div className="tf-card overflow-x-auto">
      <table className="min-w-full text-left">
        <thead style={{ borderBottom: "1px solid #BEB5A9", backgroundColor: "#E1D4C2" }}>
          <tr className="text-xs uppercase tracking-wide" style={{ color: "#6E473B" }}>
            <th className="px-5 py-3.5">Name</th>
            <th className="px-5 py-3.5">Email</th>
            <th className="px-5 py-3.5">Role</th>
            {!readOnly ? <th className="px-5 py-3.5 text-right">Actions</th> : null}
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={readOnly ? 3 : 4} className="px-5 py-10 text-center text-sm" style={{ color: "#A78D78" }}>
                No users found.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr
                key={user.id}
                className="text-sm transition last:border-0 hover:opacity-90"
                style={{ borderBottom: "1px solid #BEB5A9" }}
              >
                <td className="px-5 py-4 font-medium" style={{ color: "#291C0E" }}>
                  {user.name}
                </td>
                <td className="px-5 py-4" style={{ color: "#6E473B" }}>
                  {user.email}
                </td>
                <td className="px-5 py-4" style={{ color: "#6E473B" }}>
                  {user.role}
                </td>
                {!readOnly ? (
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(user)}
                        className="rounded-xl p-2 transition hover:opacity-80"
                        style={{ border: "1px solid #BEB5A9", color: "#6E473B", backgroundColor: "#FAF7F2" }}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(user.id)}
                        className="rounded-xl p-2 transition hover:opacity-80"
                        style={{ border: "1px solid #BEB5A9", color: "#6E473B", backgroundColor: "#FAF7F2" }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                ) : null}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;
