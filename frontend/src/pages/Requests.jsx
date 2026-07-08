import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import RequestTable from "../components/RequestTable";
import RejectModal from "../components/RejectModal";
import {
  approveRequest,
  getPendingRequests,
  rejectRequest,
} from "../services/changeRequestService";

function Requests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [processingId, setProcessingId] = useState(null);
  const [rejectTarget, setRejectTarget] = useState(null);

  const loadRequests = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getPendingRequests();
      setRequests(response || []);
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
    setSuccess("");
    try {
      await approveRequest(requestId);
      setSuccess("Request approved successfully.");
      await loadRequests();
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
    setSuccess("");
    try {
      await rejectRequest(rejectTarget.id, remarks);
      setSuccess("Request rejected successfully.");
      setRejectTarget(null);
      await loadRequests();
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
          title="Pending Requests"
          description="Review and approve or reject task change requests submitted by users."
        />

        {error ? (
          <div className="tf-card p-4 text-sm" style={{ color: "#6E473B" }}>
            {error}
          </div>
        ) : null}
        {success ? (
          <div className="tf-card p-4 text-sm" style={{ color: "#291C0E" }}>
            {success}
          </div>
        ) : null}

        {loading ? (
          <p className="text-sm" style={{ color: "#6E473B" }}>
            Loading requests...
          </p>
        ) : (
          <RequestTable
            requests={requests}
            onApprove={handleApprove}
            onReject={setRejectTarget}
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
    </MainLayout>
  );
}

export default Requests;
