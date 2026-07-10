import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import ApprovalQueue from "../components/ApprovalQueue";
import RejectModal from "../components/RejectModal";
import RequestDetailsDrawer from "../components/RequestDetailsDrawer";
import { useToast } from "../context/ToastContext";
import {
  approveRequest,
  getPendingRequests,
  rejectRequest,
} from "../services/changeRequestService";
import { sortRequestsNewestFirst } from "../utils/requestUtils";

function Requests() {
  const { showToast } = useToast();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState(null);
  const [rejectTarget, setRejectTarget] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const loadRequests = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getPendingRequests();
      setRequests(sortRequestsNewestFirst(response || []));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load pending requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleApprove = async (requestId) => {
    setProcessingId(requestId);
    setError("");
    try {
      await approveRequest(requestId);
      setRequests((prev) => prev.filter((request) => request.id !== requestId));
      if (selectedRequest?.id === requestId) {
        setSelectedRequest(null);
      }
      showToast("Request approved.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to approve request.");
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (remarks) => {
    if (!rejectTarget) return;
    setProcessingId(rejectTarget.id);
    setError("");
    try {
      await rejectRequest(rejectTarget.id, remarks);
      setRequests((prev) => prev.filter((request) => request.id !== rejectTarget.id));
      if (selectedRequest?.id === rejectTarget.id) {
        setSelectedRequest(null);
      }
      setRejectTarget(null);
      showToast("Request rejected.", "error");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reject request.");
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader
          label="Administration"
          title="Approvals"
          description="Review and approve or reject task change requests submitted by users."
        />

        {error ? (
          <div className="tf-card p-4 text-sm" style={{ color: "#6E473B" }}>
            {error}
          </div>
        ) : null}

        {loading ? (
          <p className="text-sm" style={{ color: "#6E473B" }}>
            Loading approval queue...
          </p>
        ) : (
          <ApprovalQueue
            requests={requests}
            onApprove={handleApprove}
            onReject={setRejectTarget}
            onView={setSelectedRequest}
            processingId={processingId}
          />
        )}
      </div>

      <RejectModal
        isOpen={Boolean(rejectTarget)}
        request={rejectTarget}
        loading={processingId === rejectTarget?.id}
        onClose={() => setRejectTarget(null)}
        onConfirm={handleReject}
      />

      <RequestDetailsDrawer
        isOpen={Boolean(selectedRequest)}
        request={selectedRequest}
        mode="admin"
        onClose={() => setSelectedRequest(null)}
      />
    </MainLayout>
  );
}

export default Requests;
