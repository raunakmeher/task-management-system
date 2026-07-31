import { format } from "date-fns";
import {
  CheckCircle,
  FileText,
  MessageSquare,
  Paperclip,
  PlusCircle,
  RefreshCcw,
  UserPlus,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getTaskHistory } from "../services/historyService";

const actionConfig = {
  TASK_CREATED: { label: "Task Created", icon: PlusCircle, color: "#9BA888" },
  TASK_ASSIGNED: { label: "Task Assigned", icon: UserPlus, color: "#6E473B" },
  STATUS_UPDATED: { label: "Status Updated", icon: RefreshCcw, color: "#A78D78" },
  COMMENT_ADDED: { label: "Comment Added", icon: MessageSquare, color: "#6E473B" },
  FILE_ATTACHED: { label: "File Attached", icon: Paperclip, color: "#8267A3" },
  REQUEST_APPROVED: { label: "Request Approved", icon: CheckCircle, color: "#9BA888" },
  REQUEST_REJECTED: { label: "Request Rejected", icon: XCircle, color: "#C97A6A" },
};

function HistorySkeleton() {
  return (
    <div
      className="rounded-xl border p-4 shadow-sm"
      style={{ borderColor: "#BEB5A9", backgroundColor: "#FFFFFF" }}
    >
      <div className="flex animate-pulse items-start gap-3">
        <div className="h-8 w-8 rounded-full" style={{ backgroundColor: "#E1D4C2" }} />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-32 rounded" style={{ backgroundColor: "#E1D4C2" }} />
          <div className="h-3 w-full rounded" style={{ backgroundColor: "#E1D4C2" }} />
          <div className="h-3 w-40 rounded" style={{ backgroundColor: "#E1D4C2" }} />
        </div>
      </div>
    </div>
  );
}

function formatTimestamp(value) {
  if (!value) return "—";
  return format(new Date(value), "dd MMM yyyy • h:mm a");
}

function TaskHistory({ taskId }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadHistory = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await getTaskHistory(taskId);
        setHistory(response || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load task history.");
      } finally {
        setLoading(false);
      }
    };

    if (taskId) {
      loadHistory();
    }
  }, [taskId]);

  const sortedHistory = useMemo(
    () =>
      [...history].sort(
        (first, second) => new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime(),
      ),
    [history],
  );

  return (
    <section
      className="mt-4 rounded-xl border p-4 shadow-sm"
      style={{ borderColor: "#BEB5A9", backgroundColor: "#FFFFFF" }}
    >
      <h3 className="text-sm font-semibold" style={{ color: "#291C0E" }}>
        History
      </h3>

      <div className="mt-4 space-y-3">
        {loading ? (
          <>
            <HistorySkeleton />
            <HistorySkeleton />
          </>
        ) : error ? (
          <p className="text-sm" style={{ color: "#6E473B" }}>
            Unable to load task history.
          </p>
        ) : sortedHistory.length === 0 ? (
          <p className="text-sm" style={{ color: "#6E473B" }}>
            No activity recorded yet.
          </p>
        ) : (
          sortedHistory.map((entry) => {
            const config = actionConfig[entry.action] || {
              label: entry.action?.replaceAll("_", " ") || "Activity",
              icon: FileText,
              color: "#6E473B",
            };
            const Icon = config.icon;

            return (
              <article
                key={entry.id}
                className="rounded-xl border p-4 shadow-sm"
                style={{ borderColor: "#BEB5A9", backgroundColor: "#FFFFFF" }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "#E1D4C2", color: config.color }}
                    aria-hidden="true"
                  >
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold" style={{ color: "#291C0E" }}>
                      {config.label}
                    </p>
                    <p className="mt-1 text-sm" style={{ color: "#291C0E" }}>
                      {entry.description}
                    </p>
                    <p className="mt-2 text-xs" style={{ color: "#6E473B" }}>
                      {entry.userName || "Unknown user"} · {formatTimestamp(entry.createdAt)}
                    </p>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}

export default TaskHistory;
