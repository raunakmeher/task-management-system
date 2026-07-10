const approvalStyles = {
  PENDING: { backgroundColor: "#D4B896", color: "#291C0E" },
  APPROVED: { backgroundColor: "#9BA888", color: "#291C0E" },
  REJECTED: { backgroundColor: "#C97A6A", color: "#FAF7F2" },
};

function ApprovalBadge({ status }) {
  const style = approvalStyles[status] || {
    backgroundColor: "#BEB5A9",
    color: "#291C0E",
  };

  return (
    <span className="inline-flex rounded-full px-2.5 py-1 text-xs font-medium" style={style}>
      {status?.replaceAll("_", " ") || "Unknown"}
    </span>
  );
}

export default ApprovalBadge;
