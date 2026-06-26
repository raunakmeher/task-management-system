const statusStyles = {
  PENDING: {
    backgroundColor: "#D4B896",
    color: "#291C0E",
  },
  IN_PROGRESS: {
    backgroundColor: "#C9A89A",
    color: "#291C0E",
  },
  COMPLETED: {
    backgroundColor: "#9BA888",
    color: "#291C0E",
  },
};

function StatusBadge({ status }) {
  const style = statusStyles[status] || {
    backgroundColor: "#BEB5A9",
    color: "#291C0E",
  };

  return (
    <span
      className="inline-flex rounded-full px-2.5 py-1 text-xs font-medium"
      style={style}
    >
      {status?.replaceAll("_", " ") || "Unknown"}
    </span>
  );
}

export default StatusBadge;
