import { useState } from "react";

function RejectModal({ isOpen, request, loading, onClose, onConfirm }) {
  const [remarks, setRemarks] = useState("");

  if (!isOpen || !request) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    onConfirm(remarks);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(41,28,14,0.45)" }}>
      <div className="tf-card w-full max-w-md p-6">
        <h2 className="text-lg font-semibold" style={{ color: "#291C0E" }}>
          Reject Request
        </h2>
        <p className="mt-2 text-sm" style={{ color: "#6E473B" }}>
          Rejecting request #{request.id}. Add optional remarks for the requester.
        </p>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <textarea
            className="tf-input"
            rows={3}
            placeholder="Remarks (optional)"
            value={remarks}
            onChange={(event) => setRemarks(event.target.value)}
          />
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
