import { X } from "lucide-react";
import ApprovalBadge from "./ApprovalBadge";
import PriorityBadge from "./PriorityBadge";
import StatusBadge from "./StatusBadge";
import {
  formatDate,
  formatDateTime,
  formatRequestType,
} from "../utils/requestUtils";

function DetailRow({ label, children }) {
  return (
    <div className="py-3" style={{ borderBottom: "1px solid #BEB5A9" }}>
      <p className="text-xs font-medium uppercase tracking-wide" style={{ color: "#A78D78" }}>
        {label}
      </p>
      <div className="mt-1 text-sm" style={{ color: "#291C0E" }}>
        {children}
      </div>
    </div>
  );
}

function RejectionBlock({ request }) {
  if (request.approvalStatus !== "REJECTED") {
    return null;
  }

  return (
    <div
      className="mt-4 rounded-xl p-4"
      style={{ backgroundColor: "#F5E8E4", border: "1px solid #C97A6A" }}
    >
      <p className="text-sm font-semibold" style={{ color: "#6E473B" }}>
        Rejected
      </p>
      <div className="mt-3 space-y-2 text-sm" style={{ color: "#291C0E" }}>
        <div>
          <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
            Reason
          </p>
          <p>{request.remarks || "No reason provided."}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
            Rejected By
          </p>
          <p>{request.approvedByName || "Admin"}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
            Rejected On
          </p>
          <p>{formatDate(request.approvedAt)}</p>
        </div>
      </div>
    </div>
  );
}

function ApprovalBlock({ request }) {
  if (request.approvalStatus !== "APPROVED") {
    return null;
  }

  return (
    <div
      className="mt-4 rounded-xl p-4"
      style={{ backgroundColor: "#E8EFE3", border: "1px solid #9BA888" }}
    >
      <p className="text-sm font-semibold" style={{ color: "#6E473B" }}>
        Approved
      </p>
      <div className="mt-3 space-y-2 text-sm" style={{ color: "#291C0E" }}>
        <div>
          <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
            Approved By
          </p>
          <p>{request.approvedByName || "Admin"}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
            Approved On
          </p>
          <p>{formatDate(request.approvedAt)}</p>
        </div>
        {request.remarks ? (
          <div>
            <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
              Admin Remarks
            </p>
            <p>{request.remarks}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function RequestDetailsContent({ request, mode = "user" }) {
  if (!request) return null;

  const commonRows = (
    <>
      <DetailRow label="Request Type">{formatRequestType(request.requestType)}</DetailRow>
      <DetailRow label="Status">
        <ApprovalBadge status={request.approvalStatus} />
      </DetailRow>
      <DetailRow label="Requested On">{formatDateTime(request.createdAt)}</DetailRow>
      {mode === "admin" ? (
        <DetailRow label="Requester">{request.requestedByName}</DetailRow>
      ) : null}
    </>
  );

  if (request.requestType === "CREATE_TASK") {
    return (
      <>
        {commonRows}
        <DetailRow label="Title">{request.title}</DetailRow>
        <DetailRow label="Description">{request.description}</DetailRow>
        <DetailRow label="Priority">
          <PriorityBadge priority={request.priority} />
        </DetailRow>
        <DetailRow label="Due Date">{formatDate(request.dueDate)}</DetailRow>
        <ApprovalBlock request={request} />
        <RejectionBlock request={request} />
      </>
    );
  }

  if (request.requestType === "ASSIGN_TASK") {
    return (
      <>
        {commonRows}
        <DetailRow label="Task">{request.taskTitle}</DetailRow>
        {mode === "admin" ? (
          <>
            <DetailRow label="Description">{request.taskDescription || "—"}</DetailRow>
            <DetailRow label="Priority">
              <PriorityBadge priority={request.taskPriority} />
            </DetailRow>
            <DetailRow label="Due Date">{formatDate(request.taskDueDate)}</DetailRow>
            <DetailRow label="Current Status">
              <StatusBadge status={request.taskStatus} />
            </DetailRow>
          </>
        ) : null}
        <DetailRow label="Current Assignee">{request.currentAssigneeName || "Unassigned"}</DetailRow>
        <DetailRow label="Requested Assignee">{request.requestedAssigneeName}</DetailRow>
        <ApprovalBlock request={request} />
        <RejectionBlock request={request} />
      </>
    );
  }

  if (request.requestType === "UPDATE_STATUS") {
    return (
      <>
        {commonRows}
        <DetailRow label="Task">{request.taskTitle}</DetailRow>
        {mode === "admin" ? (
          <>
            <DetailRow label="Description">{request.taskDescription || "—"}</DetailRow>
            <DetailRow label="Priority">
              <PriorityBadge priority={request.taskPriority} />
            </DetailRow>
            <DetailRow label="Due Date">{formatDate(request.taskDueDate)}</DetailRow>
            <DetailRow label="Current Assignee">{request.currentAssigneeName || "Unassigned"}</DetailRow>
          </>
        ) : null}
        <DetailRow label="Old Status">
          <StatusBadge status={request.previousStatus} />
        </DetailRow>
        <DetailRow label="Requested Status">
          <StatusBadge status={request.requestedStatus} />
        </DetailRow>
        <ApprovalBlock request={request} />
        <RejectionBlock request={request} />
      </>
    );
  }

  return commonRows;
}

function RequestDetailsDrawer({ isOpen, request, onClose, mode = "user" }) {
  if (!isOpen || !request) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end" style={{ backgroundColor: "rgba(41,28,14,0.35)" }}>
      <button type="button" className="flex-1" onClick={onClose} aria-label="Close drawer" />
      <aside
        className="h-full w-full max-w-md overflow-y-auto p-6 shadow-xl"
        style={{ backgroundColor: "#FAF7F2", borderLeft: "1px solid #BEB5A9" }}
      >
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide" style={{ color: "#A78D78" }}>
              Request Details
            </p>
            <h2 className="mt-1 text-lg font-semibold" style={{ color: "#291C0E" }}>
              #{request.id}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2"
            style={{ color: "#291C0E", border: "1px solid #BEB5A9" }}
          >
            <X size={18} />
          </button>
        </div>

        <RequestDetailsContent request={request} mode={mode} />
      </aside>
    </div>
  );
}

export default RequestDetailsDrawer;
