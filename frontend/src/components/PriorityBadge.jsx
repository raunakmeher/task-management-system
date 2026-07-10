const priorityStyles = {
  LOW: { backgroundColor: "#E1D4C2", color: "#6E473B" },
  MEDIUM: { backgroundColor: "#D4B896", color: "#291C0E" },
  HIGH: { backgroundColor: "#C9A89A", color: "#291C0E" },
  CRITICAL: { backgroundColor: "#6E473B", color: "#FAF7F2" },
};

function PriorityBadge({ priority }) {
  const style = priorityStyles[priority] || priorityStyles.MEDIUM;

  return (
    <span className="inline-flex rounded-full px-2.5 py-1 text-xs font-medium" style={style}>
      {priority || "MEDIUM"}
    </span>
  );
}

export default PriorityBadge;
