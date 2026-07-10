import ApprovalBadge from "./ApprovalBadge";
import PriorityBadge from "./PriorityBadge";
import StatusBadge from "./StatusBadge";
import {
  formatDateTime,
  formatRequestType,
  getRequestTaskTitle,
} from "../utils/requestUtils";

function ApprovalQueue({ requests, onApprove, onReject, onView, processingId }) {
  if (requests.length === 0) {
    return (
      <div className="tf-card p-10 text-center text-sm" style={{ color: "#A78D78" }}>
        No pending requests in the approval queue.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {requests.map((request) => (
        <div key={request.id} className="tf-card p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="grid flex-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                  Request Type
                </p>
                <p className="mt-1 text-sm font-medium" style={{ color: "#291C0E" }}>
                  {formatRequestType(request.requestType)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                  Requester
                </p>
                <p className="mt-1 text-sm" style={{ color: "#6E473B" }}>
                  {request.requestedByName}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                  Created Time
                </p>
                <p className="mt-1 text-sm" style={{ color: "#6E473B" }}>
                  {formatDateTime(request.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                  Task
                </p>
                <p className="mt-1 text-sm" style={{ color: "#6E473B" }}>
                  {getRequestTaskTitle(request)}
                </p>
              </div>
              {request.priority || request.taskPriority ? (
                <div>
                  <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                    Priority
                  </p>
                  <div className="mt-1">
                    <PriorityBadge priority={request.priority || request.taskPriority} />
                  </div>
                </div>
              ) : null}
              {request.taskStatus ? (
                <div>
                  <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                    Current Status
                  </p>
                  <div className="mt-1">
                    <StatusBadge status={request.taskStatus} />
                  </div>
                </div>
              ) : null}
              {request.requestedStatus ? (
                <div>
                  <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                    Requested Status
                  </p>
                  <div className="mt-1">
                    <StatusBadge status={request.requestedStatus} />
                  </div>
                </div>
              ) : null}
              {request.requestedAssigneeName ? (
                <div>
                  <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                    Requested Assignee
                  </p>
                  <p className="mt-1 text-sm" style={{ color: "#6E473B" }}>
                    {request.requestedAssigneeName}
                  </p>
                </div>
              ) : null}
              <div>
                <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
                  Queue Status
                </p>
                <div className="mt-1">
                  <ApprovalBadge status={request.approvalStatus} />
                </div>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onView(request)}
                className="tf-btn-secondary text-xs"
              >
                View Details
              </button>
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
          </div>
        </div>
      ))}
    </div>
  );
}

export default ApprovalQueue;
