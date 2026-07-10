import { useEffect, useState } from "react";

function RejectModal({ isOpen, request, loading, onClose, onConfirm }) {
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setRemarks("");
      setError("");
    }
  }, [isOpen, request?.id]);

  if (!isOpen || !request) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!remarks.trim()) {
      setError("Reason for rejection is required.");
      return;
    }
    onConfirm(remarks.trim());
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(41,28,14,0.45)" }}
    >
      <div className="tf-card w-full max-w-md p-6">
        <h2 className="text-lg font-semibold" style={{ color: "#291C0E" }}>
          Reject Request
        </h2>
        <p className="mt-2 text-sm" style={{ color: "#6E473B" }}>
          Rejecting request #{request.id}. Provide a reason for the requester.
        </p>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <textarea
              className="tf-input"
              rows={4}
              placeholder="Reason for rejection"
              value={remarks}
              onChange={(event) => {
                setRemarks(event.target.value);
                setError("");
              }}
              required
            />
            {error ? (
              <p className="mt-2 text-xs" style={{ color: "#6E473B" }}>
                {error}
              </p>
            ) : null}
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="tf-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="tf-btn-primary">
              {loading ? "Rejecting..." : "Reject"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RejectModal;
