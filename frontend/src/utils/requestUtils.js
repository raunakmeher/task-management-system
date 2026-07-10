export function formatRequestType(type) {
  return type?.replaceAll("_", " ") || "Unknown";
}

export function formatDateTime(value) {
  if (!value) return "—";
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getRequestTaskTitle(request) {
  if (request.requestType === "CREATE_TASK") {
    return request.title || "—";
  }
  return request.taskTitle || "—";
}

export function sortRequestsNewestFirst(requests) {
  return [...requests].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}
