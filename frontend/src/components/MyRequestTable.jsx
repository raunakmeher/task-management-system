import ApprovalBadge from "./ApprovalBadge";
import {
  formatDateTime,
  formatRequestType,
  getRequestTaskTitle,
} from "../utils/requestUtils";

function MyRequestTable({ requests, onView }) {
  return (
    <div className="tf-card overflow-x-auto">
      <table className="min-w-[980px] w-full text-left">
        <thead style={{ borderBottom: "1px solid #BEB5A9", backgroundColor: "#E1D4C2" }}>
          <tr className="text-xs uppercase tracking-wide" style={{ color: "#6E473B" }}>
            <th className="px-5 py-3.5">Request Type</th>
            <th className="px-5 py-3.5">Task Title</th>
            <th className="px-5 py-3.5">Requested On</th>
            <th className="px-5 py-3.5">Current Status</th>
            <th className="px-5 py-3.5">Approved/Rejected By</th>
            <th className="px-5 py-3.5 text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-5 py-10 text-center text-sm" style={{ color: "#A78D78" }}>
                No requests found.
              </td>
            </tr>
          ) : (
            requests.map((request) => (
              <tr
                key={request.id}
                className="text-sm transition hover:opacity-90"
                style={{ borderBottom: "1px solid #BEB5A9" }}
              >
                <td className="px-5 py-4 font-medium" style={{ color: "#291C0E" }}>
                  {formatRequestType(request.requestType)}
                </td>
                <td className="px-5 py-4" style={{ color: "#6E473B" }}>
                  {getRequestTaskTitle(request)}
                </td>
                <td className="px-5 py-4" style={{ color: "#6E473B" }}>
                  {formatDateTime(request.createdAt)}
                </td>
                <td className="px-5 py-4">
                  <ApprovalBadge status={request.approvalStatus} />
                </td>
                <td className="px-5 py-4" style={{ color: "#6E473B" }}>
                  {request.approvedByName || "—"}
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    onClick={() => onView(request)}
                    className="tf-btn-secondary text-xs"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MyRequestTable;
