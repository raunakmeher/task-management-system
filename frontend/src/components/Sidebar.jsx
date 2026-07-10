import {
  BarChart3,
  CheckSquare,
  ClipboardList,
  FileClock,
  LayoutDashboard,
  LogOut,
  Menu,
  Users,
  X,
} from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const baseNavItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Users", path: "/users", icon: Users },
  { name: "Tasks", path: "/tasks", icon: CheckSquare },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
];

function NavItem({ item, onNavigate }) {
  const location = useLocation();
  const Icon = item.icon;
  const isActive =
    item.path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(item.path);

  return (
    <NavLink
      to={item.path}
      end={item.path === "/"}
      onClick={onNavigate}
      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition hover:opacity-90"
      style={
        isActive
          ? { backgroundColor: "#6E473B", color: "#FAF7F2", boxShadow: "0 2px 8px rgba(41,28,14,0.08)" }
          : { color: "#291C0E" }
      }
    >
      <Icon size={18} strokeWidth={2} />
      {item.name}
    </NavLink>
  );
}

function SidebarContent({ onNavigate }) {
  const { name, role, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const navItems = isAdmin
    ? [...baseNavItems, { name: "Approvals", path: "/requests", icon: ClipboardList }]
    : [...baseNavItems, { name: "My Requests", path: "/my-requests", icon: FileClock }];

  const handleLogout = () => {
    logout();
    navigate("/login");
    onNavigate?.();
  };

  return (
    <>
      <div className="px-6 pt-8 pb-6">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold"
            style={{ backgroundColor: "#6E473B", color: "#FAF7F2" }}
          >
            TF
          </div>
          <div>
            <p className="text-lg font-semibold" style={{ color: "#291C0E" }}>
              TaskFlow
            </p>
            <p className="text-xs" style={{ color: "#A78D78" }}>
              Project workspace
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 pb-4">
        <div
          className="rounded-2xl p-3"
          style={{ backgroundColor: "#E1D4C2", border: "1px solid #BEB5A9" }}
        >
          <p className="truncate text-sm font-semibold" style={{ color: "#291C0E" }}>
            {name || "User"}
          </p>
          <p className="truncate text-xs uppercase tracking-wide" style={{ color: "#6E473B" }}>
            {role || "USER"}
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-4">
        {navItems.map((item) => (
          <NavItem key={item.path} item={item} onNavigate={onNavigate} />
        ))}
      </nav>

      <div className="px-4 pb-6">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition hover:opacity-90"
          style={{ color: "#291C0E", border: "1px solid #BEB5A9" }}
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </>
  );
}

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <aside
        className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col lg:flex"
        style={{
          backgroundColor: "#FAF7F2",
          borderRight: "1px solid #BEB5A9",
        }}
      >
        <SidebarContent />
      </aside>

      {isOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-[#291C0E]/40"
            onClick={onClose}
            aria-label="Close menu"
          />
          <aside
            className="relative flex h-full w-[280px] flex-col shadow-xl"
            style={{
              backgroundColor: "#FAF7F2",
              borderRight: "1px solid #BEB5A9",
            }}
          >
            <button
              type="button"
              className="absolute right-4 top-4 rounded-lg p-2"
              style={{ color: "#291C0E" }}
              onClick={onClose}
            >
              <X size={20} />
            </button>
            <SidebarContent onNavigate={onClose} />
          </aside>
        </div>
      ) : null}
    </>
  );
}

export function MobileTopBar({ onMenuOpen }) {
  return (
    <header
      className="flex h-14 items-center justify-between px-4 lg:hidden"
      style={{
        backgroundColor: "#FAF7F2",
        borderBottom: "1px solid #BEB5A9",
      }}
    >
      <div className="flex items-center gap-2">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold"
          style={{ backgroundColor: "#6E473B", color: "#FAF7F2" }}
        >
          TF
        </div>
        <span className="text-sm font-semibold" style={{ color: "#291C0E" }}>
          TaskFlow
        </span>
      </div>
      <button
        type="button"
        className="rounded-lg p-2"
        style={{ color: "#291C0E", border: "1px solid #BEB5A9" }}
        onClick={onMenuOpen}
      >
        <Menu size={20} />
      </button>
    </header>
  );
}

export default Sidebar;
