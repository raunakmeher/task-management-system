function RequestTable({ requests, onApprove, onReject, processingId }) {
  const formatType = (type) => type?.replaceAll("_", " ") || "Unknown";

  const getSummary = (request) => {
    switch (request.requestType) {
      case "CREATE_TASK":
        return request.title;
      case "ASSIGN_TASK":
        return `${request.taskTitle} → ${request.requestedAssigneeName}`;
      case "UPDATE_STATUS":
        return `${request.taskTitle} → ${request.requestedStatus?.replaceAll("_", " ")}`;
      default:
        return "—";
    }
  };

  return (
    <div className="tf-card overflow-x-auto">
      <table className="min-w-[900px] w-full text-left">
        <thead style={{ borderBottom: "1px solid #BEB5A9", backgroundColor: "#E1D4C2" }}>
          <tr className="text-xs uppercase tracking-wide" style={{ color: "#6E473B" }}>
            <th className="px-5 py-3.5">Type</th>
            <th className="px-5 py-3.5">Summary</th>
            <th className="px-5 py-3.5">Requested By</th>
            <th className="px-5 py-3.5">Created</th>
            <th className="px-5 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {requests.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-5 py-10 text-center text-sm" style={{ color: "#A78D78" }}>
                No pending requests.
              </td>
            </tr>
          ) : (
            requests.map((request) => (
              <tr
                key={request.id}
                className="text-sm"
                style={{ borderBottom: "1px solid #BEB5A9" }}
              >
                <td className="px-5 py-4 font-medium" style={{ color: "#291C0E" }}>
                  {formatType(request.requestType)}
                </td>
                <td className="px-5 py-4" style={{ color: "#6E473B" }}>
                  {getSummary(request)}
                </td>
                <td className="px-5 py-4" style={{ color: "#6E473B" }}>
                  {request.requestedByName}
                </td>
                <td className="px-5 py-4" style={{ color: "#6E473B" }}>
                  {request.createdAt ? new Date(request.createdAt).toLocaleString() : "—"}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      disabled={processingId === request.id}
                      onClick={() => onApprove(request.id)}
                      className="tf-btn-primary text-xs"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      disabled={processingId === request.id}
                      onClick={() => onReject(request)}
                      className="tf-btn-secondary text-xs"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RequestTable;
