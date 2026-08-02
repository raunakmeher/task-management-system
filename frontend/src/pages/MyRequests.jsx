import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useLocation } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import MyRequestTable from "../components/MyRequestTable";
import RequestDetailsDrawer from "../components/RequestDetailsDrawer";
import { getMyRequests } from "../services/changeRequestService";
import { sortRequestsNewestFirst } from "../utils/requestUtils";

function MyRequests() {
  const location = useLocation();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState(location.state?.statusFilter || "ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRequest, setSelectedRequest] = useState(null);

  const loadRequests = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getMyRequests();
      setRequests(sortRequestsNewestFirst(response || []));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load your requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  useEffect(() => {
    const handleFocus = () => {
      loadRequests();
    };
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  useEffect(() => {
    if (location.state?.statusFilter) {
      setStatusFilter(location.state.statusFilter);
    }
  }, [location.state]);

  const filteredRequests = useMemo(() => {
    const query = searchTerm.toLowerCase();
    return requests.filter((request) => {
      const title = (request.title || request.taskTitle || "").toLowerCase();
      const matchesSearch = title.includes(query);
      const matchesStatus =
        statusFilter === "ALL" || request.approvalStatus === statusFilter;
      const matchesType = typeFilter === "ALL" || request.requestType === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [requests, searchTerm, statusFilter, typeFilter]);

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader
          label="Workflow"
          title="My Requests"
          description="Track every task, assignment, and status change request you have submitted."
        />

        <div className="tf-card flex flex-col gap-3 p-4 md:flex-row md:items-center">
          <div className="relative w-full md:max-w-sm">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: "#A78D78" }}
            />
            <input
              className="tf-input"
              style={{ paddingLeft: "3.25rem" }}
              placeholder="Search by task title"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
          <select
            className="tf-input md:w-auto"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
          <select
            className="tf-input md:w-auto"
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
          >
            <option value="ALL">All Request Types</option>
            <option value="CREATE_TASK">Create Task</option>
            <option value="ASSIGN_TASK">Assign Task</option>
            <option value="UPDATE_STATUS">Update Status</option>
          </select>
        </div>

        {error ? (
          <div className="tf-card p-4 text-sm" style={{ color: "#6E473B" }}>
            {error}
          </div>
        ) : null}

        {loading ? (
          <p className="text-sm" style={{ color: "#6E473B" }}>
            Loading your requests...
          </p>
        ) : (
          <MyRequestTable requests={filteredRequests} onView={setSelectedRequest} />
        )}
      </div>

      <RequestDetailsDrawer
        isOpen={Boolean(selectedRequest)}
        request={selectedRequest}
        mode="user"
        onClose={() => setSelectedRequest(null)}
      />
    </MainLayout>
  );
}

export default MyRequests;
