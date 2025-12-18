import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AdminRequests = () => {
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [statusFilter, setStatusFilter] = useState(""); // "" means all

  // Fetch all requests and staff list
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axios.get("http://localhost:3000/requests/all", {
          headers: { Authorization: `Bearer ${sessionStorage.getItem("token")}` },
        });
        setRequests(res.data.requests || []);
        setFilteredRequests(res.data.requests || []);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to fetch requests");
      }
    };

    const fetchStaff = async () => {
      try {
        const res = await axios.get("http://localhost:3000/auth?role=staff", {
          headers: { Authorization: `Bearer ${sessionStorage.getItem("token")}` },
        });
        setStaffList(res.data.users || []);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to fetch staff list");
      }
    };

    fetchRequests();
    fetchStaff();
  }, []);

  // Filter requests whenever statusFilter changes
  useEffect(() => {
    if (!statusFilter) {
      setFilteredRequests(requests);
    } else {
      setFilteredRequests(requests.filter((r) => r.status === statusFilter));
    }
  }, [statusFilter, requests]);

  const handleAssign = async (requestId, staffId) => {
    try {
      const res = await axios.put(
        `http://localhost:3000/requests/assign/${requestId}`,
        { staffId },
        { headers: { Authorization: `Bearer ${sessionStorage.getItem("token")}` } }
      );
      toast.success(res.data.message);

      setRequests((prev) =>
        prev.map((r) =>
          r._id === requestId ? { ...r, assignedTo: res.data.request.assignedTo } : r
        )
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to assign request");
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6 text-rose-700">All Requests</h1>

      {/* Filter */}
      <div className="mb-6 flex items-center gap-4">
        <label className="font-medium text-gray-700">Filter by Status:</label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-rose-400 outline-none"
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {filteredRequests.length === 0 ? (
        <p className="text-gray-500 text-center py-10">No requests found.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredRequests.map((req) => (
            <div
              key={req._id}
              className="bg-white shadow-xl rounded-2xl overflow-hidden hover:scale-105 transform transition-all duration-300"
            >
              <img
                src={req.image}
                alt={req.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-800">{req.title}</h2>
                <p className="text-gray-600 mt-1">{req.description}</p>

                {/* Status Badge */}
                <p className="mt-2">
                  Status:{" "}
                  <span
                    className={`px-2 py-1 rounded-full text-white font-medium ${
                      req.status === "completed"
                        ? "bg-green-500"
                        : req.status === "in-progress"
                        ? "bg-blue-500"
                        : "bg-yellow-500"
                    }`}
                  >
                    {req.status}
                  </span>
                </p>

                {/* Assign Staff */}
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-gray-500 font-medium">Assign to:</span>
                  <select
                    value={req.assignedTo?._id || ""}
                    onChange={(e) => handleAssign(req._id, e.target.value)}
                    className="border rounded-lg px-2 py-1 focus:ring-2 focus:ring-rose-400 outline-none"
                  >
                    <option value="">Select Staff</option>
                    {staffList.map((staff) => (
                      <option key={staff._id} value={staff._id}>
                        {staff.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminRequests;
